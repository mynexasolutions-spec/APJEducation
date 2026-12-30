import type { ExamSlug } from "./exams.ts";

export interface ExamEvent {
  id: string;
  start: string; // YYYY-MM-DD
  end?: string;
  title: string;
  detail: string;
  exam?: ExamSlug;
  /** Sample events are made up for the preview. Exam dates are real. */
  sample?: boolean;
}

export const examDates: ExamEvent[] = [
  { id: "jee-s2-open", start: "2027-01-05", title: "JEE Main Session 2 applications open", detail: "Until 3 February 2027", exam: "jee-main" },
  { id: "upsc-notify", start: "2027-01-13", title: "UPSC Civil Services notification", detail: "Applications until 2 February 2027", exam: "upsc-cse" },
  { id: "jee-s2-exam", start: "2027-04-02", end: "2027-04-07", title: "JEE Main Session 2 exam", detail: "2 to 7 April 2027", exam: "jee-main" },
  { id: "nda-1-exam", start: "2027-04-11", title: "NDA & NA (I) exam", detail: "Written exam", exam: "nda" },
  { id: "nda-2-notify", start: "2027-05-12", title: "NDA & NA (II) notification", detail: "Applications until 1 June 2027", exam: "nda" },
  { id: "upsc-prelims", start: "2027-05-23", title: "UPSC Civil Services Preliminary", detail: "General Studies and CSAT", exam: "upsc-cse" },
  { id: "upsc-mains", start: "2027-08-20", title: "UPSC Civil Services Main begins", detail: "Written papers", exam: "upsc-cse" },
  { id: "nda-2-exam", start: "2027-09-19", title: "NDA & NA (II) exam", detail: "Written exam", exam: "nda" },
];

export const apjEvents: ExamEvent[] = [
  { id: "strategy-session", start: "2027-01-17", title: "How to plan your UPSC Prelims revision", detail: "Free online session, 11 am", exam: "upsc-cse", sample: true },
  { id: "jee-doubt-day", start: "2027-01-24", title: "JEE Mathematics doubt-solving day", detail: "Free online session, 4 pm", exam: "jee-main", sample: true },
  { id: "career-meet", start: "2027-02-07", title: "Government careers after class 12", detail: "Open meeting for students and parents, 10 am", sample: true },
];
