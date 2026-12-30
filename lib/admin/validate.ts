import "server-only";
import { z } from "zod";
import { iconNames } from "@/components/Icon";
import { env } from "@/lib/env";
import type { Field } from "./config";

export const slugify = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");

const isUrl = (v: string) => { try { return ["https:", "http:"].includes(new URL(v).protocol); } catch { return false; } };
const isPath = (v: string) => /^\/(?![/\\])[^\s\\]*$/.test(v);
/** Files come from our ImageKit folder, or from the starter files that ship with the website. */
const isFile = (v: string, folder: string, ext: string) =>
  !/\.\.|[\s\\?#]/.test(v) && new RegExp(`\\.(${ext})$`, "i").test(v) && (v.startsWith(`${env.imagekitEndpoint}/`) || v.startsWith(folder) || /^\/logo-[\w-]+\.png$/.test(v));

function rule(f: Field): z.ZodType {
  const text = (max: number) => z.string().trim().max(max, `Keep it under ${max} characters`).refine((v) => !f.required || v, "Please fill this in");
  const optional = (check: (v: string) => boolean, message: string) => text(500).refine((v) => !v || check(v), message);
  const finish = (r: z.ZodType) => (f.nullable ? r.transform((v) => v || null) : r);
  switch (f.type) {
    case "text": case "textarea": return finish(text(f.max ?? 200));
    case "slug": return z.string().trim().max(80).refine((v) => !v || slugify(v) === v, "Use only small letters, numbers and hyphens");
    case "url": return finish(optional(isUrl, "Enter a full address that starts with https://"));
    case "link": return finish(optional((v) => isPath(v) || isUrl(v), "Enter a page such as /contact, or a full address"));
    case "image": return optional((v) => isFile(v, "/images/", "jpe?g|png|webp"), "Upload a photo or pick one from your files");
    case "pdf": return optional((v) => isFile(v, "/resources/", "pdf"), "Upload a PDF or pick one from your files");
    case "toggle": return z.boolean();
    case "icon": return z.string().refine((v) => (iconNames as string[]).includes(v), "Choose an icon");
    case "select": return z.string().refine((v) => f.options!.some((o) => o.value === v), "Choose one");
    case "exam": case "topic": return text(80).transform((v) => v || null);
    case "date": return z.string().refine((v) => (v ? /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) : !f.required), "Choose a date").transform((v) => v || null);
    case "number": {
      const range = `Enter a whole number from ${f.min ?? 0} to ${f.max ?? 1_000_000}`;
      return z.union([z.number(), z.string(), z.null()]).transform((v) => (v === null || v === "" ? null : Number(v)))
        .refine((v) => (v === null ? !f.required : Number.isInteger(v) && v >= (f.min ?? 0) && v <= (f.max ?? 1_000_000)), range);
    }
    case "strings": case "list": {
      const item = f.type === "list" ? shape(f.fields!) : z.string().trim().min(1, "Please fill this in").max(300, "Keep it under 300 characters");
      return z.array(item).max(f.max ?? 50, `At most ${f.max ?? 50}`).refine((v) => !f.required || v.length > 0, "Add at least one");
    }
  }
}
/** Empty dates and texts are stored as null, and come back that way when the form is saved again. */
const orEmpty = (f: Field) => (["toggle", "number", "strings", "list"].includes(f.type) ? rule(f) : z.preprocess((v) => v ?? "", rule(f)));
const shape = (fields: Field[]) => z.object(Object.fromEntries(fields.map((f) => [f.name, orEmpty(f)])));

export type Errors = Record<string, string>;

/** Checks everything the browser sent. Unknown fields are dropped, so only the listed ones reach the database. */
export function validate(fields: Field[], input: unknown): { data: Record<string, unknown>; errors?: undefined } | { data?: undefined; errors: Errors } {
  const result = shape(fields).safeParse(input);
  if (!result.success) {
    const errors: Errors = {};
    for (const issue of result.error.issues) errors[issue.path.join(".")] ??= issue.code === "invalid_type" ? "Please check this" : issue.message;
    return { errors };
  }
  const data = result.data as Record<string, unknown>;
  for (const f of fields) {
    if (f.type !== "slug" || data[f.name]) continue;
    data[f.name] = slugify(String(data[f.from!] ?? ""));
    if (!data[f.name]) return { errors: { [f.name]: "Write a short address in English letters, for example neet-2027-dates" } };
  }
  return { data };
}
