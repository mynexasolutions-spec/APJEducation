import "server-only";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { iconNames, type IconName } from "@/components/Icon";
import { contentDefaults, type Content, type ContentKey } from "./content-defaults";
import { todayIST } from "./dates";
import { env } from "./env";
import { readAll } from "./supabase/read-all";
import type { ApplicationForm, Booklet, Exam, ExamEvent, ExamRef, FaqTopic, Notice, Paper, Vacancy } from "./types";

/** Every cached read carries this tag. Saving in the dashboard expires it, which refreshes all public pages. */
export const CONTENT_TAG = "content";

type Row = Record<string, never>;

/**
 * Reads published rows with the public key, so the database's own access rules apply here too.
 * Results are cached for an hour. A failed read throws, and Next.js keeps serving the last good page.
 */
const read = cache(async (table: string, order: string): Promise<Row[]> => {
  const db = createClient(env.supabaseUrl, env.supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (url, init) => fetch(url, { ...init, signal: AbortSignal.timeout(15_000), next: { revalidate: 3600, tags: [CONTENT_TAG] } }) },
  });
  return (await readAll(db, table, order)) as Row[];
});

export const getExams = cache(async (): Promise<Exam[]> =>
  (await read("exams", "sort,short")).map((r) => ({
    slug: r.slug, short: r.short, name: r.name, nameHi: r.name_hi, field: r.field, body: r.body, image: r.image, imageAlt: r.image_alt,
    officialUrl: r.official_url, officialPapersUrl: r.official_papers_url, about: r.about, eligibility: r.eligibility, stages: r.stages, subjects: r.subjects,
  })));

const getRefs = cache(async () => new Map((await getExams()).map((e, index): [string, ExamRef] => [e.slug, { slug: e.slug, short: e.short, index }])));

/** Rows that belong to a hidden exam are hidden with it. */
async function withExam(table: string, order: string) {
  const [rows, refs] = await Promise.all([read(table, order), getRefs()]);
  return rows.filter((r) => !r.exam || refs.has(r.exam)).map((r) => ({ r, exam: r.exam ? refs.get(r.exam)! : null }));
}
type WithExam = { r: Row; exam: ExamRef };

export const getPapers = cache(async (): Promise<Paper[]> => {
  const rows = (await withExam("papers", "year desc,paper")) as WithExam[];
  return rows
    .sort((a, b) => a.exam.index - b.exam.index)
    .map(({ r, exam }) => ({ id: r.id, exam, year: r.year, paper: r.paper, questions: r.questions, file: r.file, sizeKb: r.size_kb, pages: r.pages, sample: r.sample }));
});

export const getBooklets = cache(async (): Promise<Booklet[]> =>
  ((await withExam("booklets", "sort,title")) as WithExam[]).map(({ r, exam }) => ({
    id: r.id, exam, title: r.title, subject: r.subject, summary: r.summary, file: r.file, sizeKb: r.size_kb, pages: r.pages, sample: r.sample,
  })));

export const getForms = cache(async (): Promise<ApplicationForm[]> =>
  ((await withExam("application_forms", "title")) as WithExam[]).map(({ r, exam }) => ({
    id: r.id, exam, title: r.title, opens: r.opens, closes: r.closes, examDate: r.exam_date, note: r.note, applyUrl: r.apply_url,
  })));

export const getEvents = cache(async (): Promise<ExamEvent[]> =>
  (await withExam("events", "start_date,title")).map(({ r, exam }) => ({
    id: r.id, kind: r.kind, exam, title: r.title, detail: r.detail, start: r.start_date, end: r.end_date, sample: r.sample,
  })));

export const getNotices = cache(async (): Promise<Notice[]> =>
  (await withExam("notices", "posted_on desc,created_at desc")).map(({ r, exam }) => ({
    slug: r.slug, date: r.posted_on, exam, title: r.title, titleHi: r.title_hi, body: r.body, link: r.link_url ? { label: r.link_label || "Open the website", url: r.link_url } : null,
  })));

/** The ones that still take applications come first, the one that closes soonest on top. */
export const getVacancies = cache(async (): Promise<Vacancy[]> => {
  const today = todayIST();
  const closed = (r: Row) => (r.last_date as string) < today;
  return (await read("vacancies", "last_date,title")).sort((a, b) => Number(closed(a)) - Number(closed(b))).map((r) => ({
    id: r.id, slug: r.slug, title: r.title, titleHi: r.title_hi, organization: r.organization, registration: r.registration, openings: r.openings,
    lastDate: r.last_date, dates: r.dates, duties: r.duties, benefits: r.benefits, grades: r.grades, payNote: r.pay_note, testText: r.test_text, testFacts: r.test_facts,
    whatsapp: r.whatsapp, email: r.email, formOpen: r.form_open, question: r.question, declaration: r.declaration, thanks: r.thanks,
  }));
});

export const getFaq = cache(async (): Promise<FaqTopic[]> => {
  const [topics, items, fill] = await Promise.all([read("faq_topics", "sort,title"), read("faq_items", "sort,question"), placeholders()]);
  return topics
    .map((t) => ({
      slug: t.slug as string, title: t.title as string, titleHi: t.title_hi as string,
      icon: (iconNames.includes(t.icon) ? t.icon : "help") as IconName,
      items: items.filter((i) => i.topic === t.slug).map((i) => fill({
        id: i.id, q: i.question, hi: i.question_hi, a: i.answer, aHi: i.answer_hi, onHome: i.on_home, link: i.link_url ? { label: i.link_label || "Read more", href: i.link_url } : null,
      })),
    }))
    .filter((t) => t.items.length > 0);
});

const rawContent = cache(async () => {
  const rows = await read("site_content", "key");
  return Object.fromEntries(Object.entries(contentDefaults).map(([key, value]) => [key, { ...value, ...(rows.find((r) => r.key === key)?.value as object | undefined) }])) as Content;
});

/** Replaces words such as {exams} in any text, however deep it sits. */
const placeholders = cache(async () => {
  const [{ site }, exams, papers, booklets] = await Promise.all([rawContent(), getExams(), getPapers(), getBooklets()]);
  const words: Record<string, string> = {
    site: site.name, siteHi: site.nameHi, exams: String(exams.length), papers: String(papers.length), booklets: String(booklets.length),
    examNames: exams.map((e) => e.short).join(", "),
  };
  const fill = <T,>(value: T): T => {
    if (typeof value === "string") return value.replace(/\{(\w+)\}/g, (all, word) => words[word] ?? all) as T;
    if (Array.isArray(value)) return value.map(fill) as T;
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)])) as T;
    return value;
  };
  return fill;
});

/** The text and photos of one page, or the site details. */
export async function getContent<K extends ContentKey>(key: K): Promise<Content[K]> {
  const [content, fill] = await Promise.all([rawContent(), placeholders()]);
  return fill(content[key]);
}
export const getSite = () => getContent("site");
