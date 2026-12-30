// npm run db:migrate  applies new files from supabase/migrations
// npm run db:seed     adds the starting content, only to tables that are still empty
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { Client } from "pg";
import { contentDefaults } from "../lib/content-defaults.ts";
import { apjEvents, examDates } from "../supabase/seed/events.ts";
import { exams } from "../supabase/seed/exams.ts";
import { faqTopics, homeQuestions } from "../supabase/seed/faq.ts";
import { applicationForms } from "../supabase/seed/forms.ts";
import { notices } from "../supabase/seed/notices.ts";
import { vacancies } from "../supabase/seed/vacancies.ts";

const root = path.join(import.meta.dirname, "..");
if (existsSync(path.join(root, ".env"))) process.loadEnvFile(path.join(root, ".env"));
const url = process.env.SUPABASE_DB_URL;
if (!url) throw new Error("SUPABASE_DB_URL is missing in .env");

// Supabase signs its database certificate itself. Set SUPABASE_DB_CA to the certificate file from
// Supabase > Database > Settings to verify it. Without it the connection is encrypted but not verified.
const ca = process.env.SUPABASE_DB_CA;
const local = ["localhost", "127.0.0.1"].includes(new URL(url).hostname);
const db = new Client({ connectionString: url, ssl: local ? false : ca ? { ca: readFileSync(ca, "utf8") } : { rejectUnauthorized: false } });

async function migrate() {
  await db.query("create schema if not exists app_private");
  await db.query("create table if not exists app_private.migrations (name text primary key, applied_at timestamptz not null default now())");
  const done = new Set((await db.query("select name from app_private.migrations")).rows.map((r) => r.name));
  const dir = path.join(root, "supabase", "migrations");
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".sql") && !done.has(f)).sort()) {
    await db.query("begin");
    await db.query(readFileSync(path.join(dir, name), "utf8"));
    await db.query("insert into app_private.migrations (name) values ($1)", [name]);
    await db.query("commit");
    console.log(`Applied ${name}`);
  }
  // Tells the Supabase API about new tables.
  await db.query("notify pgrst, 'reload schema'");
}

async function fill(table: string, rows: Record<string, unknown>[]) {
  const { rows: [{ n }] } = await db.query(`select count(*)::int as n from public.${table}`);
  if (n > 0) return console.log(`${table}: already has ${n} rows, left as it is`);
  for (const row of rows) {
    const columns = Object.keys(row);
    const values = Object.values(row).map((v) => (v !== null && typeof v === "object" ? JSON.stringify(v) : (v ?? null)));
    await db.query(`insert into public.${table} (${columns.join(", ")}) values (${columns.map((_, i) => `$${i + 1}`).join(", ")})`, values);
  }
  console.log(`${table}: added ${rows.length}`);
}

async function seed() {
  const manifest = JSON.parse(readFileSync(path.join(root, "supabase", "seed", "pdf-manifest.json"), "utf8"));
  type Pdf = { file: string; sizeKb: number; pages: number; exam: string };
  await db.query("begin");
  await fill("exams", exams.map((e, i) => ({
    slug: e.slug, short: e.short, name: e.name, name_hi: e.nameHi, field: e.field, body: e.body, image: e.image, image_alt: e.imageAlt,
    official_url: e.officialUrl, official_papers_url: e.officialPapersUrl, about: e.about, eligibility: e.eligibility, stages: e.stages, subjects: e.subjects, sort: i + 1,
  })));
  await fill("papers", manifest.papers.map((p: Pdf & { year: number; paper: string; questions: number }) => ({
    exam: p.exam, year: p.year, paper: p.paper, questions: p.questions, file: p.file, size_kb: p.sizeKb, pages: p.pages, sample: true,
  })));
  await fill("booklets", manifest.booklets.map((b: Pdf & { title: string; subject: string; summary: string }, i: number) => ({
    exam: b.exam, title: b.title, subject: b.subject, summary: b.summary, file: b.file, size_kb: b.sizeKb, pages: b.pages, sample: true, sort: i + 1,
  })));
  await fill("application_forms", applicationForms.map((f) => ({ exam: f.exam, title: f.title, opens: f.opens, closes: f.closes, exam_date: f.examDate, note: f.note, apply_url: f.applyUrl })));
  await fill("events", [...examDates.map((e) => ({ ...e, kind: "exam" })), ...apjEvents.map((e) => ({ ...e, kind: "session" }))].map((e) => ({
    kind: e.kind, exam: e.exam, title: e.title, detail: e.detail, start_date: e.start, end_date: e.end, sample: e.sample ?? false,
  })));
  await fill("notices", notices.map((n, i) => ({
    slug: n.id, posted_on: n.date, exam: n.exam, title: n.title, title_hi: n.titleHi, body: n.body, link_label: n.link?.label, link_url: n.link?.url,
    created_at: new Date(Date.UTC(2026, 11, 29, 12) - i * 60_000).toISOString(), // keeps their order, newest first
  })));
  await fill("vacancies", vacancies);
  await fill("faq_topics", faqTopics.map((t, i) => ({ slug: t.id, icon: t.icon, title: t.title, title_hi: t.titleHi, sort: i + 1 })));
  await fill("faq_items", faqTopics.flatMap((t) => t.items.map((q, i) => ({
    topic: t.id, question: q.q, question_hi: q.hi, answer: q.a, answer_hi: q.aHi, link_label: q.link?.label, link_url: q.link?.href, on_home: homeQuestions.includes(q.q), sort: i + 1,
  }))));
  await fill("site_content", Object.entries(contentDefaults).map(([key, value]) => ({ key, value })));
  await db.query("commit");
}

const task = { migrate, seed }[process.argv[2] ?? ""];
if (!task) throw new Error("Use: npm run db:migrate or npm run db:seed");
try {
  await db.connect();
  await task();
} catch (e) {
  await db.query("rollback").catch(() => {});
  console.error("Failed, nothing was changed:", e instanceof Error ? e.message : e);
  process.exitCode = 1;
} finally {
  await db.end().catch(() => {});
}
