import type { ExamSlug } from "./exams.ts";

export interface ApplicationForm {
  id: string;
  exam: ExamSlug;
  title: string;
  /** YYYY-MM-DD in Indian time. Leave out when the dates are not announced. */
  opens?: string;
  closes?: string;
  examDate?: string;
  note?: string;
  applyUrl: string;
}

export const applicationForms: ApplicationForm[] = [
  { id: "jee-main-2027-s2", exam: "jee-main", title: "JEE Main 2027, Session 2", opens: "2027-01-05", closes: "2027-02-03", examDate: "2 to 7 April 2027", applyUrl: "https://jeemain.nta.nic.in/" },
  { id: "upsc-cse-2027", exam: "upsc-cse", title: "Civil Services (Preliminary) 2027", opens: "2027-01-13", closes: "2027-02-02", examDate: "23 May 2027", applyUrl: "https://upsconline.nic.in/" },
  { id: "nda-2-2027", exam: "nda", title: "NDA & NA (II) 2027", opens: "2027-05-12", closes: "2027-06-01", examDate: "19 September 2027", applyUrl: "https://upsconline.nic.in/" },
  { id: "nda-1-2027", exam: "nda", title: "NDA & NA (I) 2027", opens: "2026-12-02", closes: "2026-12-22", examDate: "11 April 2027", applyUrl: "https://upsconline.nic.in/" },
  { id: "neet-ug-2027", exam: "neet-ug", title: "NEET UG 2027", applyUrl: "https://neet.nta.nic.in/" },
  { id: "ssc-cgl-2027", exam: "ssc-cgl", title: "SSC CGL 2027", applyUrl: "https://ssc.gov.in/" },
  { id: "ibps-po-2027", exam: "ibps-po", title: "IBPS PO 2027", applyUrl: "https://www.ibps.in/" },
  { id: "rrb-ntpc-next", exam: "rrb-ntpc", title: "RRB NTPC, next recruitment", applyUrl: "https://www.rrbapply.gov.in/" },
  { id: "ctet-next", exam: "ctet", title: "CTET, next edition", applyUrl: "https://ctet.nic.in/" },
];
