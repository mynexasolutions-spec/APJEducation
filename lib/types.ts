import type { IconName } from "@/components/Icon";

export interface Exam {
  slug: string; short: string; name: string; nameHi: string; field: string; body: string;
  image: string; imageAlt: string; officialUrl: string; officialPapersUrl: string;
  about: string; eligibility: string;
  stages: { name: string; detail: string }[];
  subjects: string[];
}
/** The parts of an exam that lists need. `index` is its place in the list and picks its colour. */
export interface ExamRef { slug: string; short: string; index: number }

interface PdfFile { id: string; exam: ExamRef; file: string; sizeKb: number | null; pages: number | null; sample: boolean }
export interface Paper extends PdfFile { year: number; paper: string; questions: number | null }
export interface Booklet extends PdfFile { title: string; subject: string; summary: string }

/** Dates are YYYY-MM-DD in Indian time. */
export interface ApplicationForm {
  id: string; exam: ExamRef; title: string; opens: string | null; closes: string | null;
  examDate: string | null; note: string | null; applyUrl: string;
}
export interface ExamEvent {
  id: string; kind: "exam" | "session"; exam: ExamRef | null; title: string; detail: string;
  start: string; end: string | null; sample: boolean;
}
export interface Notice {
  slug: string; date: string; exam: ExamRef | null; title: string; titleHi: string; body: string;
  link: { label: string; url: string } | null;
}
export interface Vacancy {
  id: string; slug: string; title: string; titleHi: string; organization: string; registration: string; openings: string;
  lastDate: string; dates: { label: string; date: string }[]; duties: string[]; benefits: { title: string; points: string[] }[];
  grades: { grade: string; marks: string; pay: string }[]; payNote: string; testText: string; testFacts: { label: string; value: string }[];
  whatsapp: string; email: string; formOpen: boolean; question: string; declaration: string; thanks: string;
}
export interface FaqItem { id: string; q: string; hi: string; a: string; aHi: string; onHome: boolean; link: { label: string; href: string } | null }
export interface FaqTopic { slug: string; icon: IconName; title: string; titleHi: string; items: FaqItem[] }
