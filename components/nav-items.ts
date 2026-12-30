import type { IconName } from "./Icon";

/** Icon of each page in the phone menu. The labels and their order are edited in the dashboard. */
const icons: Record<string, IconName> = {
  "/": "home", "/exams": "cap", "/question-papers": "paper", "/booklets": "book", "/application-forms": "form",
  "/events": "calendar", "/notices": "bell", "/vacancies": "briefcase", "/about": "info", "/contact": "mail", "/faq": "help",
};
export const navIcon = (href: string): IconName => icons[href] ?? "external";
export const sitePages = [...Object.keys(icons), "/privacy", "/terms"];
