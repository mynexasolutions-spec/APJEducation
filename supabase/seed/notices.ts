import type { ExamSlug } from "./exams.ts";

export interface Notice {
  id: string;
  date: string; // the day it was posted on this website
  title: string;
  titleHi: string;
  body: string;
  exam?: ExamSlug;
  link?: { label: string; url: string };
}

export const notices: Notice[] = [
  {
    id: "jee-main-session-2", date: "2026-12-29", exam: "jee-main",
    title: "JEE Main 2027 Session 2: applications expected from 5 January",
    titleHi: "जेईई मेन 2027 सत्र 2: आवेदन 5 जनवरी से",
    body: "The reported application window is 5 January to 3 February 2027, with the exam from 2 to 7 April 2027. Confirm the dates on the NTA website before you apply.",
    link: { label: "Open jeemain.nta.nic.in", url: "https://jeemain.nta.nic.in/" },
  },
  {
    id: "upsc-cse-2027", date: "2026-12-29", exam: "upsc-cse",
    title: "UPSC Civil Services 2027: notification due on 13 January",
    titleHi: "यूपीएससी सिविल सेवा 2027: अधिसूचना 13 जनवरी को",
    body: "According to the UPSC calendar for 2027, applications close on 2 February and the Preliminary exam is on 23 May 2027.",
    link: { label: "Open upsc.gov.in", url: "https://www.upsc.gov.in/" },
  },
  {
    id: "ctet-dec-2026-admit-card", date: "2026-12-29", exam: "ctet",
    title: "CTET December 2026: admit card links are on the official website",
    titleHi: "सीटीईटी दिसंबर 2026: प्रवेश पत्र के लिंक उपलब्ध",
    body: "The official website also carries a list of dos and don'ts for the exam day. Read it before you leave for the centre.",
    link: { label: "Open ctet.nic.in", url: "https://ctet.nic.in/" },
  },
  {
    id: "jee-main-session-1-withdrawal", date: "2026-12-29", exam: "jee-main",
    title: "JEE Main 2027 Session 1: option to withdraw with a partial fee refund",
    titleHi: "जेईई मेन 2027 सत्र 1: आंशिक शुल्क वापसी के साथ नाम वापस लेने की सुविधा",
    body: "NTA has put up a notice for candidates who want to withdraw from Session 1. The conditions and last date are in the notice.",
    link: { label: "Open jeemain.nta.nic.in", url: "https://jeemain.nta.nic.in/" },
  },
  {
    id: "neet-ug-2027-date", date: "2026-12-29", exam: "neet-ug",
    title: "NEET UG 2027: exam date not announced yet",
    titleHi: "नीट यूजी 2027: परीक्षा तिथि अभी घोषित नहीं",
    body: "Dates shared on social media are only guesses. We will post the date here once NTA announces it.",
    link: { label: "Open neet.nta.nic.in", url: "https://neet.nta.nic.in/" },
  },
];
