"use server";

import { z } from "zod";
import { getContent, getExams } from "@/lib/content";
import { allow, visitorKey } from "@/lib/limits";
import { serviceClient } from "@/lib/supabase/server";

const text = (max: number) => z.string().trim().min(1).max(max);
const schema = z.object({ topic: text(80), name: text(80), email: z.email().max(120), exam: z.string().max(80), message: text(1000) });

export type ContactResult = { ok: boolean; message: string };

/** Open to everyone, so every value is checked again here and repeat messages are limited. */
export async function sendMessage(form: FormData): Promise<ContactResult> {
  const failed = { ok: false, message: "Your message could not be sent. Please try again in a little while." };
  try {
    const parsed = schema.safeParse(Object.fromEntries(["topic", "name", "email", "exam", "message"].map((k) => [k, form.get(k) ?? ""])));
    if (!parsed.success) return { ok: false, message: "Please check your name, email and message." };
    const [content, exams] = await Promise.all([getContent("contact"), getExams()]);
    const { topic, exam, ...rest } = parsed.data;
    if (!content.topics.includes(topic) || (exam && !exams.some((e) => e.slug === exam))) return { ok: false, message: "Please reload the page and try again." };
    // People never see this field. Only automatic form fillers write in it.
    if (form.get("website")) return { ok: true, message: content.thanks };

    if (!(await allow(`contact:${await visitorKey()}`, 5, 3600))) return { ok: false, message: "You have sent several messages already. Please try again after an hour." };
    if (!(await allow("contact:all", 300, 86_400))) return failed;

    const { error } = await serviceClient().from("contact_messages").insert({ ...rest, topic, exam: exam || null });
    if (error) throw new Error(error.message);
    return { ok: true, message: content.thanks };
  } catch (e) {
    console.error("Contact form failed:", e instanceof Error ? e.message : e);
    return failed;
  }
}
