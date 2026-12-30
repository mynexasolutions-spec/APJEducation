import type { NextRequest } from "next/server";
import { findApplications, readFilter, type Application } from "@/lib/admin/applications";
import { getAdmin } from "@/lib/admin/auth";
import { todayIST } from "@/lib/dates";
import { readAll } from "@/lib/supabase/read-all";

const columns: [string, keyof Application][] = [
  ["Number", "number"], ["Post", "vacancy"], ["Status", "status"], ["Name", "name"], ["Father or husband", "guardian"], ["Date of birth", "birth_date"], ["Gender", "gender"],
  ["Mobile", "mobile"], ["Another mobile", "mobile_2"], ["Email", "email"], ["State", "state"], ["District", "district"], ["Address", "address"], ["PIN", "pin"],
  ["Qualification", "qualification"], ["Course and institute", "qualification_details"], ["Present work", "occupation"], ["Experience", "experience"], ["Statement", "statement"], ["Sent on", "created_at"],
];

/** A spreadsheet runs cells that start with these signs as formulas, so an apostrophe goes in front. */
const cell = (value: unknown) => {
  const text = String(value ?? "");
  return `"${(/^\s*[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};
const time = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
const SIZE = 1000;

/** The applications of the current filter as a file for Excel. Only for admins. */
export async function GET(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    const admin = await getAdmin();
    if (!admin) return new Response("Please log in first.", { status: 401, headers });
    const filter = readFilter(Object.fromEntries(request.nextUrl.searchParams));
    const posts = new Map((await readAll(admin.db, "vacancies", "title")).map((v) => [v.id, v.title]));
    const lines = [columns.map(([label]) => cell(label)).join(",")];
    for (let from = 0; ; from += SIZE) {
      const { rows } = await findApplications(admin.db, filter, from, SIZE);
      for (const r of rows) lines.push(columns.map(([, key]) => cell(key === "vacancy" ? posts.get(r.vacancy) : key === "created_at" ? time.format(new Date(r.created_at)) : r[key])).join(","));
      if (rows.length < SIZE) break;
    }
    // The mark at the start tells Excel that the file has Hindi letters.
    return new Response(`\uFEFF${lines.join("\r\n")}\r\n`, {
      headers: { ...headers, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="applications-${todayIST()}.csv"` },
    });
  } catch (e) {
    console.error("Applications file failed:", e instanceof Error ? e.message : e);
    return new Response("The file could not be made. Please try again.", { status: 500, headers });
  }
}
