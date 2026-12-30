"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { CONTENT_TAG } from "@/lib/content";
import { contentDefaults } from "@/lib/content-defaults";
import { env } from "@/lib/env";
import { allow, visitorKey } from "@/lib/limits";
import { readAll } from "@/lib/supabase/read-all";
import { sessionClient } from "@/lib/supabase/server";
import { statuses } from "./applications";
import { requireAdmin } from "./auth";
import { collectionByKey, collections, pageByKey, pages, sectionsOf, uploads, wordsIn, type UploadKind } from "./config";
import { deleteFile, fileDetails, listFiles, signUpload, type StoredFile } from "./imagekit";
import { slugify, validate, type Errors } from "./validate";

// Each function here can be called by anyone who knows its address, so each one starts with requireAdmin()
// (or a limit, for the login) and checks what it was given.

export interface Result { ok: boolean; message?: string; errors?: Errors; id?: string }

const isId = (v: unknown): v is string => z.uuid().safeParse(v).success;
const FAILED: Result = { ok: false, message: "Something went wrong and nothing was changed. Please try again." };

/** Turns database errors into words. Anything unexpected is logged and stays on the server. */
function explain(error: { code?: string; message: string }): Result {
  if (error.code === "23505") return { ok: false, errors: { slug: "This address is already in use. Choose another." } };
  if (error.code === "23514") return { ok: false, message: "Check the dates. The last day cannot be before the first day." };
  if (error.code === "23503" || error.code === "23001") return { ok: false, message: "Other entries still use this one. Move or delete them first." };
  console.error("Dashboard change failed:", error.code, error.message);
  return FAILED;
}

export async function saveItem(key: string, id: string | null, values: unknown): Promise<Result> {
  const { db } = await requireAdmin();
  const collection = collectionByKey(key);
  if (!collection || (id !== null && !isId(id))) return FAILED;
  const { data, errors } = validate(collection.fields, values);
  if (errors) return { ok: false, errors };

  const table = db.from(collection.table);
  const { data: rows, error } = await (id ? table.update(data).eq("id", id) : table.insert(data)).select("id");
  if (error) return explain(error);
  if (rows.length === 0) return { ok: false, message: "This entry no longer exists. Someone may have deleted it." };
  updateTag(CONTENT_TAG);
  return { ok: true, id: rows[0].id };
}

export async function setPublished(key: string, id: string, published: boolean): Promise<Result> {
  const { db } = await requireAdmin();
  const collection = collectionByKey(key);
  if (!collection || !isId(id) || typeof published !== "boolean") return FAILED;
  const { error } = await db.from(collection.table).update({ published }).eq("id", id);
  if (error) return explain(error);
  updateTag(CONTENT_TAG);
  return { ok: true };
}

export async function deleteItem(key: string, id: string): Promise<Result> {
  const { db } = await requireAdmin();
  const collection = collectionByKey(key);
  if (!collection || !isId(id)) return FAILED;
  const { error } = await db.from(collection.table).delete().eq("id", id);
  if (["23503", "23001"].includes(error?.code ?? "") && key === "vacancies") return { ok: false, message: "People have applied for this post. Hide it, or delete its applications first." };
  if (error) return explain(error);
  updateTag(CONTENT_TAG);
  return { ok: true };
}

export async function savePage(key: string, values: unknown): Promise<Result> {
  const { db } = await requireAdmin();
  const page = pageByKey(key);
  if (!page) return FAILED;
  const { data, errors } = validate(page.fields, values);
  if (errors) return { ok: false, errors };
  const { error } = await db.from("site_content").upsert({ key: page.key, value: data }, { onConflict: "key" });
  if (error) return explain(error);
  updateTag(CONTENT_TAG);
  return { ok: true };
}

// Search --------------------------------------------------------------------------

export interface Found { title: string; where: string; text: string; href: string }

/** Everything that can be found with "Find anything". The browser filters it while the admin types. */
export async function searchIndex(): Promise<Found[]> {
  const { db } = await requireAdmin();
  const [content, exams, ...lists] = await Promise.all([readAll(db, "site_content", "key"), readAll(db, "exams", "sort"), ...collections.map((c) => readAll(db, c.table, c.order))]);
  const examName = new Map(exams.map((e) => [e.slug, String(e.short)]));
  const text = (values: unknown[]) => wordsIn(values).join(" · ").slice(0, 3000);
  return [
    ...collections.map((c) => ({ title: c.title, where: "List", text: c.intro, href: `/admin/${c.key}` })),
    { title: "Messages", where: "List", text: "Sent through the contact page", href: "/admin/messages" },
    { title: "Applications", where: "List", text: "Sent through the vacancy form", href: "/admin/applications" },
    { title: "Photos and PDFs", where: "Files", text: "Upload or delete files", href: "/admin/files" },
    { title: "Password", where: "Account", text: "Change your password", href: "/admin/account" },
    ...pages.flatMap((p) => {
      const value: Record<string, unknown> = { ...contentDefaults[p.key], ...(content.find((r) => r.key === p.key)?.value as object | undefined) };
      return sectionsOf(p).map((s) => ({
        title: s.title === p.title ? p.title : `${p.title}: ${s.title}`, where: "Website text", href: `/admin/pages/${p.key}?s=${s.key}`,
        text: text([s.fields.map((f) => value[f.name]), s.fields.map((f) => f.label)]),
      }));
    }),
    ...collections.flatMap((c, i) => lists[i].map((r) => {
      const exam = examName.get(r.exam) ?? "";
      return { title: c.name(r, exam), where: c.title, href: `/admin/${c.key}/${r.id}`, text: text([exam, ...c.fields.filter((f) => !["slug", "date", "icon"].includes(f.type)).map((f) => r[f.name])]) };
    })),
  ];
}

// Files -------------------------------------------------------------------------

const isKind = (v: unknown): v is UploadKind => typeof v === "string" && Object.hasOwn(uploads, v);

export async function startUpload(kind: string, name: string): Promise<{ url: string; fields: Record<string, string> } | null> {
  await requireAdmin();
  if (!isKind(kind) || typeof name !== "string") return null;
  const dot = name.lastIndexOf(".");
  const ext = name.slice(dot + 1).toLowerCase();
  if (dot < 0 || !(uploads[kind].ext as readonly string[]).includes(ext)) return null;
  return signUpload(kind, `${slugify(name.slice(0, dot)).slice(0, 60) || "file"}.${ext}`);
}

export async function getFiles(kind: string, skip = 0): Promise<StoredFile[] | null> {
  await requireAdmin();
  if (!isKind(kind) || !Number.isInteger(skip) || skip < 0) return null;
  return listFiles(kind, skip).catch((e) => { console.error("File list failed:", e.message); return null; });
}

export async function removeFile(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  if (typeof id !== "string" || !/^[a-f0-9]{24}$/i.test(id)) return FAILED;
  try {
    const file = await fileDetails(id);
    // Only files uploaded for this website, and only when no page uses them.
    if (!Object.values(uploads).some((u) => file.url.startsWith(`${env.imagekitEndpoint}${u.folder}/`))) return FAILED;
    const tables = [...collections.map((c) => [c.table, "id"]), ["site_content", "key"]];
    const all = await Promise.all(tables.map(([table, order]) => readAll(db, table, order)));
    if (JSON.stringify(all).includes(file.url)) return { ok: false, message: "This file is in use on the website. Replace it there first." };
    await deleteFile(id);
    refresh();
    return { ok: true };
  } catch (e) {
    console.error("File delete failed:", e instanceof Error ? e.message : e);
    return FAILED;
  }
}

// Messages ------------------------------------------------------------------------

export async function setMessageStatus(id: string, status: string): Promise<Result> {
  const { db } = await requireAdmin();
  if (!isId(id) || !["new", "read", "done"].includes(status)) return FAILED;
  const { error } = await db.from("contact_messages").update({ status }).eq("id", id);
  if (error) return explain(error);
  refresh();
  return { ok: true };
}

export async function deleteMessage(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  if (!isId(id)) return FAILED;
  const { error } = await db.from("contact_messages").delete().eq("id", id);
  if (error) return explain(error);
  refresh();
  return { ok: true };
}

// Vacancy applications --------------------------------------------------------------

export async function setApplicationStatus(id: string, status: string): Promise<Result> {
  const { db } = await requireAdmin();
  if (!isId(id) || !(statuses as readonly string[]).includes(status)) return FAILED;
  const { error } = await db.from("vacancy_applications").update({ status }).eq("id", id);
  if (error) return explain(error);
  refresh();
  return { ok: true };
}

export async function deleteApplication(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  if (!isId(id)) return FAILED;
  const { error } = await db.from("vacancy_applications").delete().eq("id", id);
  if (error) return explain(error);
  refresh();
  return { ok: true };
}

// Login ---------------------------------------------------------------------------

const credentials = z.object({ email: z.email().max(120), password: z.string().min(1).max(200) });

export async function signIn(_: Result, form: FormData): Promise<Result> {
  // The same words for a wrong email, a wrong password and an account that is not an admin.
  const wrong = { ok: false, message: "This email and password do not match an admin account." };
  const parsed = credentials.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!parsed.success) return wrong;
  try {
    const { email, password } = parsed.data;
    if (!(await allow(`login:${await visitorKey()}`, 10, 900)) || !(await allow(`login:${email.toLowerCase()}`, 20, 900))) {
      return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again." };
    }
    const db = await sessionClient();
    const { error } = await db.auth.signInWithPassword({ email, password });
    if (error) return wrong;
    const { data: isAdmin } = await db.rpc("is_admin");
    if (isAdmin !== true) {
      await db.auth.signOut({ scope: "local" });
      return wrong;
    }
  } catch (e) {
    console.error("Login failed:", e instanceof Error ? e.message : e);
    return { ok: false, message: "Login is not working right now. Please try again in a little while." };
  }
  redirect("/admin");
}

export async function signOut() {
  const db = await sessionClient();
  await db.auth.signOut({ scope: "local" });
  redirect("/admin/login");
}

export async function changePassword(_: Result, form: FormData): Promise<Result> {
  const { db, id, email } = await requireAdmin();
  const [current, next, again] = ["current", "next", "again"].map((k) => String(form.get(k) ?? ""));
  if (next.length < 8 || next.length > 72) return { ok: false, message: "Use 8 to 72 characters for the new password." };
  if (next !== again) return { ok: false, message: "The two new passwords are not the same." };
  if (!(await allow(`password:${id}`, 5, 900))) return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again." };
  const check = createClient(env.supabaseUrl, env.supabaseKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error: wrong } = await check.auth.signInWithPassword({ email, password: current });
  if (wrong) return { ok: false, message: "The current password is not correct." };
  await check.auth.signOut({ scope: "local" });
  const { error } = await db.auth.updateUser({ password: next, current_password: current });
  if (error) {
    console.error("Password change failed:", error.message);
    return { ok: false, message: "The password was not changed. Try a longer or less common one." };
  }
  await db.auth.signOut({ scope: "others" });
  return { ok: true, message: "Password changed. Other devices have been signed out." };
}
