import type { SupabaseClient } from "@supabase/supabase-js";

export const statuses = ["new", "shortlisted", "selected", "rejected"] as const;
export type Status = (typeof statuses)[number];
export interface Application {
  id: string; number: number; vacancy: string; name: string; guardian: string; birth_date: string; gender: string; mobile: string; mobile_2: string | null; email: string;
  state: string; district: string; address: string; pin: string; qualification: string; qualification_details: string; occupation: string; experience: string | null;
  statement: string; status: Status; created_at: string;
}
export interface Filter { status: Status | ""; vacancy: string; q: string }

/** Takes only what the page knows from the address bar. */
export function readFilter(params: { status?: unknown; vacancy?: unknown; q?: unknown }): Filter {
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    status: statuses.find((s) => s === params.status) ?? "",
    vacancy: /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(text(params.vacancy)) ? text(params.vacancy) : "",
    // Letters, digits and what emails need. Nothing else can reach the database filter.
    q: text(params.q).replace(/[^\p{L}\p{M}\p{N}@.\-+ ]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 60),
  };
}

export const filterQuery = (f: Filter) => new URLSearchParams(Object.entries(f).filter(([, v]) => v));

/** One part of the matching applications, the newest first. */
export async function findApplications(db: SupabaseClient, f: Filter, from: number, size: number): Promise<{ rows: Application[]; count: number }> {
  let query = db.from("vacancy_applications").select("*", { count: "exact" }).order("number", { ascending: false });
  if (f.status) query = query.eq("status", f.status);
  if (f.vacancy) query = query.eq("vacancy", f.vacancy);
  if (f.q) query = query.or([...["name", "district", "state", "mobile", "email"].map((c) => `${c}.ilike."%${f.q}%"`), ...(/^\d{4,9}$/.test(f.q) ? [`number.eq.${f.q}`] : [])].join(","));
  const { data, count, error } = await query.range(from, from + size - 1);
  if (error && error.code !== "PGRST103") throw new Error(`Could not read applications: ${error.message}`);
  return { rows: (data ?? []) as Application[], count: count ?? 0 };
}
