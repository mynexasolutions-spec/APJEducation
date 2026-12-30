"use server";

import { z } from "zod";
import { getVacancies } from "@/lib/content";
import { todayIST } from "@/lib/dates";
import { allow, visitorKey } from "@/lib/limits";
import { serviceClient } from "@/lib/supabase/server";
import { genders, MIN_AGE, qualifications, states, yearsBefore } from "@/lib/vacancy-options";

const text = (max: number) => z.string().trim().min(1, "Please fill this in").max(max, `Keep it under ${max} characters`);
const oneOf = (list: string[]) => z.string().refine((v) => list.includes(v), "Please choose one");
const mobile = z.string().transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "")).refine((v) => /^[6-9]\d{9}$/.test(v), "Enter a 10-digit mobile number");

const schema = z.object({
  name: text(80), guardian: text(80),
  birth_date: z.string().refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && v > "1920-01-01", "Enter your date of birth")
    .refine((v) => v <= yearsBefore(todayIST(), MIN_AGE), `You must be at least ${MIN_AGE} years old`),
  gender: oneOf(genders), mobile,
  mobile_2: z.union([z.literal("").transform(() => null), mobile]),
  email: z.email("Enter a correct email address").max(120), state: oneOf(states), district: text(60), address: text(300),
  pin: z.string().trim().regex(/^[1-9]\d{5}$/, "Enter a 6-digit PIN code"),
  qualification: oneOf(qualifications), qualification_details: text(160), occupation: text(120),
  experience: z.string().trim().max(1000, "Keep it under 1000 characters").transform((v) => v || null),
  statement: text(1500),
});

export interface ApplyResult { ok: boolean; message?: string; errors?: Record<string, string>; number?: number }

/** Open to everyone, so every value is checked again here and repeat applications are limited. */
export async function apply(slug: string, form: FormData): Promise<ApplyResult> {
  const failed = { ok: false, message: "Your application could not be sent. Please try again in a little while." };
  try {
    const vacancy = (await getVacancies()).find((v) => v.slug === slug);
    if (!vacancy) return { ok: false, message: "This vacancy is no longer on the website." };
    if (!vacancy.formOpen || vacancy.lastDate < todayIST()) return { ok: false, message: "Applications for this post are closed." };

    const parsed = schema.safeParse(Object.fromEntries(Object.keys(schema.shape).map((k) => [k, String(form.get(k) ?? "")])));
    const errors: Record<string, string> = {};
    for (const issue of parsed.error?.issues ?? []) errors[String(issue.path[0])] ??= issue.code === "invalid_union" ? "Enter a 10-digit mobile number" : issue.message;
    if (form.get("declaration") !== "yes") errors.declaration = "Please accept the declaration";
    if (!parsed.success || errors.declaration) return { ok: false, message: "Please correct the marked fields.", errors };
    // People never see this field. Only automatic form fillers write in it.
    if (form.get("website")) return { ok: true };

    if (!(await allow(`apply:${await visitorKey()}`, 10, 3600))) return { ok: false, message: "Several applications were sent from this connection. Please try again after an hour." };
    if (!(await allow("apply:all", 3000, 86_400))) return failed;

    const { data, error } = await serviceClient().from("vacancy_applications").insert({ ...parsed.data, vacancy: vacancy.id }).select("number").single();
    if (error) throw new Error(error.message);
    return { ok: true, number: data.number };
  } catch (e) {
    console.error("Vacancy form failed:", e instanceof Error ? e.message : e);
    return failed;
  }
}
