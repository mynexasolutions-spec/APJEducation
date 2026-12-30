import type { IconName } from "@/components/Icon";
import type { ContentKey } from "@/lib/content-defaults";

/**
 * Everything the dashboard can edit. The lists, forms and input checks are all built from this file,
 * so a new field needs a column in a migration (or a default in content-defaults.ts) and one line here.
 */
export type FieldType =
  | "text" | "textarea" | "number" | "date" | "toggle" | "select" | "icon"
  | "slug" // address of a page, made from another field when left empty
  | "url" // full https address
  | "link" // page on this website, or a full address
  | "exam" | "topic" // choice from another list
  | "image" | "pdf"
  | "strings" // list of short texts
  | "list"; // list of small groups of fields

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  /** Longest text, highest number or most items. */
  max?: number;
  min?: number;
  help?: string;
  options?: { value: string; label: string }[];
  fields?: Field[];
  /** Name of one item in a list, for the Add button. */
  item?: string;
  /** Saved as empty in the database instead of as an empty text. */
  nullable?: boolean;
  /** For "slug": the field it is made from. For "pdf": where the file size goes. */
  from?: string;
  /** Takes half the width on larger screens. */
  half?: boolean;
  /** Value of a new entry. */
  initial?: unknown;
  /** Starts a titled group of fields. */
  group?: string;
}

export interface Collection {
  key: string;
  table: string;
  title: string;
  singular: string;
  icon: IconName;
  intro: string;
  order: string;
  /** Column shown as the name of a row, and smaller details under it. */
  name: (row: Record<string, unknown>, exam: string) => string;
  details: (row: Record<string, unknown>, exam: string) => (string | null | undefined | false)[];
  /** Public address of the entry, for the View link. */
  view?: (row: Record<string, unknown>) => string;
  /** Path of the photo column, for a small picture in the list. */
  photo?: string;
  hasExam?: boolean;
  fields: Field[];
}

const s = (v: unknown) => (v == null ? "" : String(v));
const published: Field = { name: "published", label: "Show on the website", type: "toggle", initial: true, help: "Switch off to hide it without deleting it." };
const sample: Field = { name: "sample", label: "Mark as Sample", type: "toggle", initial: false, help: "Keep it off for real material." };
const sort: Field = { name: "sort", label: "Position in the list", type: "number", required: true, min: 1, max: 9999, half: true, initial: 100, help: "1 comes first." };
const exam: Field = { name: "exam", label: "Exam", type: "exam", required: true, half: true };
const file = (label: string): Field[] => [
  { name: "file", label, type: "pdf", required: true, from: "size_kb" },
  { name: "size_kb", label: "File size in KB", type: "number", min: 1, max: 100_000, half: true, help: "Filled in when you upload." },
  { name: "pages", label: "Number of pages", type: "number", min: 1, max: 2000, half: true },
];

export const collections: Collection[] = [
  {
    key: "exams", table: "exams", title: "Exams", singular: "exam", icon: "cap", order: "sort", photo: "image",
    intro: "Each exam has its own page with its pattern, papers, booklets, form link and dates.",
    name: (r) => s(r.short), details: (r) => [s(r.name), s(r.field)], view: (r) => `/exams/${r.slug}`,
    fields: [
      { name: "short", label: "Short name", type: "text", required: true, max: 40, half: true, group: "Name", help: "Shown on cards and in menus, for example NEET UG." },
      { name: "slug", label: "Page address", type: "slug", from: "short", half: true, help: "Used in the link, for example neet-ug. Links shared earlier stop working if you change it." },
      { name: "name", label: "Full name", type: "text", required: true, max: 160 },
      { name: "name_hi", label: "Full name in Hindi", type: "text", max: 200 },
      { name: "field", label: "Field", type: "text", max: 60, half: true, help: "For example Medical." },
      { name: "body", label: "Conducted by", type: "text", max: 160, half: true },
      { name: "image", label: "Photo", type: "image", required: true, group: "Photo", help: "Best at 1536 x 1024 pixels, or any photo in 3:2 shape." },
      { name: "image_alt", label: "What the photo shows", type: "text", max: 200, help: "Read aloud to blind visitors." },
      { name: "about", label: "About the exam", type: "textarea", max: 800, group: "About the exam" },
      { name: "eligibility", label: "Who can apply", type: "textarea", max: 800 },
      { name: "stages", label: "Stages", type: "list", item: "stage", max: 12, group: "Exam pattern", fields: [
        { name: "name", label: "Stage", type: "text", required: true, max: 80 },
        { name: "detail", label: "Details", type: "textarea", required: true, max: 500 },
      ] },
      { name: "subjects", label: "Subjects", type: "strings", item: "subject", max: 40 },
      { name: "official_url", label: "Official website", type: "url", required: true, group: "Links and position" },
      { name: "official_papers_url", label: "Official page with past papers", type: "url", required: true },
      sort, published,
    ],
  },
  {
    key: "papers", table: "papers", title: "Question papers", singular: "paper", icon: "paper", order: "year desc,exam", hasExam: true,
    intro: "Question papers in PDF, sorted by exam and year on the website.",
    name: (r, e) => `${e} ${r.year}`, details: (r) => [s(r.paper), !!r.sample && "Sample"], view: (r) => s(r.file),
    fields: [
      exam,
      { name: "year", label: "Year", type: "number", required: true, min: 1950, max: 2100, half: true },
      { name: "paper", label: "Name of the paper", type: "text", required: true, max: 160, help: "For example Prelims: General Studies I." },
      ...file("Question paper (PDF)"),
      { name: "questions", label: "Number of questions", type: "number", min: 1, max: 1000, half: true },
      sample, published,
    ],
  },
  {
    key: "booklets", table: "booklets", title: "Booklets", singular: "booklet", icon: "book", order: "sort,title", hasExam: true,
    intro: "Short notes and revision booklets in PDF.",
    name: (r) => s(r.title), details: (r, e) => [e, s(r.subject), !!r.sample && "Sample"], view: (r) => s(r.file),
    fields: [
      exam,
      { name: "subject", label: "Subject", type: "text", required: true, max: 40, half: true, help: "Printed on the cover, so keep it short." },
      { name: "title", label: "Title", type: "text", required: true, max: 160 },
      { name: "summary", label: "Short description", type: "textarea", max: 400 },
      ...file("Booklet (PDF)"), sort, sample, published,
    ],
  },
  {
    key: "forms", table: "application_forms", title: "Application forms", singular: "form", icon: "form", order: "closes desc,title", hasExam: true,
    intro: "Official form links with their dates. The website works out by itself whether a form is open or closed.",
    name: (r) => s(r.title), details: (r, e) => [e, r.opens && r.closes ? `${r.opens} to ${r.closes}` : "Dates not announced"], view: () => "/application-forms",
    fields: [
      exam,
      { name: "title", label: "Title", type: "text", required: true, max: 160 },
      { name: "opens", label: "First day to apply", type: "date", half: true, help: "Leave both dates empty until they are announced." },
      { name: "closes", label: "Last day to apply", type: "date", half: true },
      { name: "exam_date", label: "Exam date", type: "text", max: 80, nullable: true, help: "Written as it should appear, for example 2 to 7 April 2027." },
      { name: "note", label: "Note", type: "textarea", max: 400, nullable: true },
      { name: "apply_url", label: "Official form link", type: "url", required: true },
      published,
    ],
  },
  {
    key: "events", table: "events", title: "Events", singular: "event", icon: "calendar", order: "start_date", hasExam: true,
    intro: "Exam dates and your own sessions. Past events leave the website by themselves.",
    name: (r) => s(r.title), details: (r, e) => [s(r.start_date), r.kind === "session" ? "Session" : "Exam date", e, !!r.sample && "Sample"], view: () => "/events",
    fields: [
      { name: "kind", label: "Type", type: "select", required: true, half: true, initial: "exam", options: [{ value: "exam", label: "Exam date" }, { value: "session", label: "Our own session" }] },
      { ...exam, required: false, help: "Leave empty if it is not about one exam." },
      { name: "title", label: "Title", type: "text", required: true, max: 160 },
      { name: "detail", label: "Details", type: "text", max: 300 },
      { name: "start_date", label: "Date", type: "date", required: true, half: true },
      { name: "end_date", label: "Last day", type: "date", half: true, help: "Only if it runs for more than one day." },
      sample, published,
    ],
  },
  {
    key: "notices", table: "notices", title: "Notices", singular: "notice", icon: "bell", order: "posted_on desc,created_at desc", hasExam: true,
    intro: "The newest notice comes first on the website.",
    name: (r) => s(r.title), details: (r, e) => [s(r.posted_on), e], view: (r) => `/notices/${r.slug}`,
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 200 },
      { name: "title_hi", label: "Title in Hindi", type: "text", max: 240 },
      { name: "slug", label: "Page address", type: "slug", from: "title", half: true, help: "Leave empty to make it from the title." },
      { name: "posted_on", label: "Date", type: "date", required: true, half: true, initial: "today" },
      { ...exam, required: false, half: false, help: "The notice then also appears on that exam's page, with its photo." },
      { name: "body", label: "Notice", type: "textarea", required: true, max: 4000 },
      { name: "link_url", label: "Link", type: "url", nullable: true, help: "Usually the official website." },
      { name: "link_label", label: "Words on the link", type: "text", max: 80, nullable: true },
      published,
    ],
  },
  {
    key: "vacancies", table: "vacancies", title: "Vacancies", singular: "vacancy", icon: "briefcase", order: "last_date desc,title",
    intro: "Posts people can apply for. The form closes by itself after the last date.",
    name: (r) => s(r.title), details: (r) => [s(r.organization), `Last date ${r.last_date}`, !r.form_open && "Form switched off"], view: (r) => `/vacancies/${r.slug}`,
    fields: [
      { name: "title", label: "Post", type: "text", required: true, max: 120, half: true, group: "Post and dates" },
      { name: "title_hi", label: "Post in Hindi", type: "text", max: 160, half: true },
      { name: "organization", label: "Organization", type: "text", required: true, max: 160 },
      { name: "registration", label: "Registration details", type: "text", max: 120, half: true },
      { name: "openings", label: "How many", type: "text", max: 160, half: true, help: "For example: one from each district." },
      { name: "last_date", label: "Last date to apply", type: "date", required: true, half: true, help: "The form closes at the end of this day." },
      { name: "slug", label: "Page address", type: "slug", from: "title", half: true, help: "Leave empty to make it from the post." },
      { name: "dates", label: "Other dates", type: "list", item: "date", max: 6, initial: [], fields: [{ name: "label", label: "What happens", type: "text", required: true, max: 60 }, { name: "date", label: "Date", type: "date", required: true }] },
      { name: "duties", label: "Work", type: "strings", item: "line", max: 15, initial: [], group: "Work and benefits" },
      { name: "benefits", label: "Benefits", type: "list", item: "group", max: 6, initial: [], fields: [{ name: "title", label: "Title", type: "text", required: true, max: 80 }, { name: "points", label: "Lines", type: "strings", item: "line", max: 10, initial: [] }] },
      { name: "grades", label: "Pay by marks", type: "list", item: "grade", max: 10, initial: [], group: "Test and pay", fields: [{ name: "grade", label: "Grade", type: "text", required: true, max: 20 }, { name: "marks", label: "Marks", type: "text", required: true, max: 60 }, { name: "pay", label: "Pay per month", type: "text", required: true, max: 80 }] },
      { name: "pay_note", label: "Note under the pay", type: "textarea", max: 500 },
      { name: "test_text", label: "Test syllabus", type: "textarea", max: 500 },
      { name: "test_facts", label: "Test facts", type: "list", item: "fact", max: 6, initial: [], fields: [{ name: "label", label: "Name", type: "text", required: true, max: 40, help: "For example: Time" }, { name: "value", label: "Value", type: "text", required: true, max: 60, help: "For example: 60 minutes" }] },
      { name: "form_open", label: "Take applications on the website", type: "toggle", initial: true, group: "Form and contact", help: "Switch off to stop the form before the last date." },
      { name: "whatsapp", label: "WhatsApp number", type: "text", max: 20, half: true }, { name: "email", label: "Email", type: "text", max: 120, half: true },
      { name: "question", label: "Question in the form", type: "text", required: true, max: 200, initial: "Why do you want this post?" },
      { name: "declaration", label: "Declaration to accept", type: "textarea", required: true, max: 500, initial: "I declare that the above information is true." },
      { name: "thanks", label: "Message after sending", type: "textarea", required: true, max: 400, initial: "We will contact you on your mobile number." },
      published,
    ],
  },
  {
    key: "questions", table: "faq_items", title: "Questions", singular: "question", icon: "help", order: "topic,sort",
    intro: "Common questions with answers in English and Hindi. Each one belongs to a topic.",
    name: (r) => s(r.question), details: (r) => [s(r.topic), !!r.on_home && "On home page"], view: () => "/faq",
    fields: [
      { name: "topic", label: "Topic", type: "topic", required: true, half: true }, sort,
      { name: "question", label: "Question", type: "text", required: true, max: 200 },
      { name: "question_hi", label: "Question in Hindi", type: "text", max: 240 },
      { name: "answer", label: "Answer", type: "textarea", required: true, max: 1500 },
      { name: "answer_hi", label: "Answer in Hindi", type: "textarea", max: 1500 },
      { name: "link_url", label: "Link", type: "link", nullable: true, help: "For example /contact" },
      { name: "link_label", label: "Words on the link", type: "text", max: 80, nullable: true },
      { name: "on_home", label: "Also show on the home page", type: "toggle", initial: false }, published,
    ],
  },
  {
    key: "topics", table: "faq_topics", title: "Question topics", singular: "topic", icon: "help", order: "sort",
    intro: "Groups on the questions page. A topic without questions is not shown.",
    name: (r) => s(r.title), details: (r) => [s(r.title_hi)], view: (r) => `/faq#${r.slug}`,
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 80 },
      { name: "title_hi", label: "Title in Hindi", type: "text", max: 120 },
      { name: "slug", label: "Short code", type: "slug", from: "title", half: true, help: "Leave empty to make it from the title." },
      { name: "icon", label: "Icon", type: "icon", half: true, initial: "help" }, sort, published,
    ],
  },
];

export const collectionByKey = (key: string) => collections.find((c) => c.key === key);

export interface PageConfig { key: ContentKey; title: string; icon: IconName; text: string; view: string; fields: Field[] }

const t = (name: string, label: string, max = 160, more: Partial<Field> = {}): Field => ({ name, label, type: "text", max, required: true, ...more });
const hi = (name: string, label: string, max = 200): Field => ({ name, label, type: "text", max });
const area = (name: string, label: string, max = 600, more: Partial<Field> = {}): Field => ({ name, label, type: "textarea", max, required: true, ...more });
const pair = (name: string, label: string, group?: string): Field[] => [t(name, label, 120, { half: true, group }), { ...hi(`${name}Hi`, "In Hindi", 160), half: true }];
const photo = (name: string, label: string, group?: string): Field[] => [
  { name, label, type: "image", required: true, group, help: "Best at 1536 x 1024 pixels, or any photo in 3:2 shape." },
  { name: `${name}Alt`, label: "What the photo shows", type: "text", max: 200, help: "Read aloud to blind visitors." },
];
const banner: Field[] = [
  ...pair("title", "Page title", "Top of the page"),
  area("intro", "Introduction", 300),
  area("description", "Description for Google", 200, { help: "Shown under the page name in search results." }),
];
const links = (name: string, label: string, max: number, hindi = false, group?: string): Field => ({
  name, label, type: "list", item: "card", max, group, fields: [
    t("title", "Title", 60), ...(hindi ? [hi("titleHi", "Title in Hindi", 80)] : []), t("text", "Text", 120),
    { name: "href", label: "Opens", type: "link", required: true }, { name: "icon", label: "Icon", type: "icon", initial: "paper" },
  ],
});
const policy: Field[] = [
  ...banner,
  { name: "updated", label: "Last updated on", type: "date", required: true, half: true, group: "Text" },
  { name: "sections", label: "Sections", type: "list", item: "section", max: 30, fields: [t("heading", "Heading", 120), area("text", "Text", 5000, { help: "Leave an empty line to start a new paragraph." })] },
];

export const pages: PageConfig[] = [
  { key: "site", title: "Website details", icon: "gear", text: "Name, logo, contact details and preview mode", view: "/", fields: [
    ...pair("name", "Website name", "Name and logo"), ...pair("tagline", "Line beside the logo"),
    { name: "logo", label: "Logo", type: "image", required: true, help: "A square picture." },
    area("description", "Description for Google", 300),
    { name: "shareImage", label: "Photo for shared links", type: "image", required: true, help: "Shown on WhatsApp and Facebook. Best at 1200 x 630 pixels." },
    t("phone", "Phone", 40, { half: true, group: "Contact details" }), t("email", "Email", 120, { half: true }),
    t("address", "Address", 300), t("hours", "Office hours", 120),
    { name: "contactIsSample", label: "These details are only samples", type: "toggle", help: "Switch off once the real details are in. Phone and email then become tappable." },
    { name: "preview", label: "Preview mode", type: "toggle", group: "Going live", help: "While this is on, Google is asked not to show the website. Switch it off when the website is ready." },
    { name: "datesCheckedOn", label: "Exam dates last checked on", type: "date", required: true, half: true },
    { ...hi("menuNote", "Line at the bottom of the phone menu", 120), group: "Menu and footer" },
    area("footerText", "Text in the footer", 300), t("footerNoticeTitle", "Notice in the footer, first words", 80), area("footerNotice", "Notice in the footer", 500),
  ] },
  { key: "announcements", title: "Announcement bar", icon: "megaphone", text: "Messages in the gold bar above every page", view: "/", fields: [
    { name: "show", label: "Show the bar", type: "toggle", help: "Without any message the bar stays hidden." },
    { name: "vacancies", label: "Announce open vacancies", type: "toggle", help: "Adds each open vacancy with its last date. It goes away by itself after that day." },
    { name: "items", label: "Your messages", type: "list", item: "message", max: 6, initial: [], fields: [t("text", "Message", 160, { required: true }), { name: "href", label: "Opens", type: "link", help: "Optional. For example /notices" }, { name: "until", label: "Show until", type: "date", help: "Optional. The message goes away after this day." }] },
  ] },
  { key: "menu", title: "Menu", icon: "menu", text: "Links at the top of every page, and their order", view: "/", fields: [
    { name: "items", label: "Links", type: "list", item: "link", max: 10, required: true, fields: [t("label", "Name", 24), { name: "href", label: "Opens", type: "link", required: true }] },
  ] },
  { key: "home", title: "Home page", icon: "home", text: "Main heading, photos and section titles", view: "/", fields: [
    t("heading", "Heading", 80, { group: "Top of the page" }), t("headingHighlight", "Heading, last words in red", 40), hi("headingHi", "Heading in Hindi"), area("intro", "Introduction", 300), t("searchHint", "Hint in the search box", 40),
    ...photo("heroImage", "Photo", "Main photo"), links("sections", "Links", 5, true, "Links under the photo"),
    ...pair("examsTitle", "Exams", "Section titles"), ...pair("papersTitle", "Question papers"), { name: "papersNote", label: "Note above the papers table", type: "textarea", max: 300 },
    ...pair("bookletsTitle", "Booklets"), { name: "bookletsNote", label: "Note above the booklets", type: "textarea", max: 300 },
    ...pair("datesTitle", "Dates"), ...pair("noticesTitle", "Notices"), ...pair("questionsTitle", "Title", "Questions"), ...photo("questionsImage", "Photo beside the questions"),
  ] },
  { key: "about", title: "About page", icon: "info", text: "Photo, story and the Yes or No answer sheet", view: "/about", fields: [
    ...banner, ...photo("image", "Photo", "First section"), ...pair("heading", "Heading"), area("text", "Text", 1500), { name: "textHi", label: "Text in Hindi", type: "textarea", max: 1500 },
    ...pair("offersTitle", "Title", "What you will find here"), links("offers", "Cards", 8),
    ...pair("sheetTitle", "Title", "Answer sheet"), { name: "answers", label: "Questions", type: "list", item: "question", max: 12, fields: [t("question", "Question"), { name: "answer", label: "Answer", type: "select", required: true, initial: "Yes", options: [{ value: "Yes", label: "Yes" }, { value: "No", label: "No" }] }, t("detail", "Explanation", 300)] },
    t("noteTitle", "Heading", 120, { group: "Note at the end" }), area("note", "Text", 800),
  ] },
  { key: "contact", title: "Contact page", icon: "mail", text: "Photo, form choices and shortcuts", view: "/contact", fields: [
    ...banner, ...photo("image", "Photo", "Contact card"), ...pair("detailsTitle", "Title over the details"), ...pair("formTitle", "Title over the form"),
    { name: "topics", label: "Choices for “What is it about?”", type: "strings", item: "choice", max: 8, required: true }, area("thanks", "Message after sending", 300), links("shortcuts", "Shortcuts below", 3),
  ] },
  { key: "faq", title: "Questions page", icon: "help", text: "Title and the card at the end", view: "/faq", fields: [...banner, ...photo("image", "Photo", "Card at the end"), ...pair("askTitle", "Title"), area("askText", "Text", 300), t("askButton", "Button", 40)] },
  { key: "exams", title: "Exams page", icon: "cap", text: "Title and introduction", view: "/exams", fields: [...banner, ...pair("compareTitle", "Title over the table", "Comparison"), area("patternNote", "Note under every exam pattern", 300)] },
  { key: "papers", title: "Question papers page", icon: "paper", text: "Title and the official papers box", view: "/question-papers", fields: [...banner, ...pair("officialTitle", "Title", "Official papers box"), area("officialText", "Text", 300)] },
  { key: "booklets", title: "Booklets page", icon: "book", text: "Title and introduction", view: "/booklets", fields: banner },
  { key: "forms", title: "Application forms page", icon: "form", text: "Title and section names", view: "/application-forms", fields: [...banner, ...pair("datedTitle", "Forms with dates", "Section titles"), ...pair("waitingTitle", "Forms without dates")] },
  { key: "guidelines", title: "Form guidelines", icon: "check", text: "Advice shown on the home and forms pages", view: "/application-forms", fields: [...pair("title", "Title"), { name: "english", label: "Points in English", type: "strings", item: "point", max: 12, required: true }, { name: "hindi", label: "Points in Hindi", type: "strings", item: "point", max: 12 }] },
  { key: "events", title: "Events page", icon: "calendar", text: "Title and section names", view: "/events", fields: [...banner, ...pair("calendarTitle", "Exam dates", "Section titles"), ...pair("sessionsTitle", "Your sessions")] },
  { key: "notices", title: "Notices page", icon: "bell", text: "Title and introduction", view: "/notices", fields: banner },
  { key: "vacancies", title: "Vacancies page", icon: "briefcase", text: "Title and introduction", view: "/vacancies", fields: banner },
  { key: "privacy", title: "Privacy", icon: "lock", text: "Privacy policy", view: "/privacy", fields: policy },
  { key: "terms", title: "Terms", icon: "lock", text: "Terms and disclaimer", view: "/terms", fields: policy },
];
export const pageByKey = (key: string) => pages.find((p) => p.key === key);

export interface Section { key: string; title: string; icon: IconName; fields: Field[] }

const sectionIcons: Record<string, IconName> = {
  "Name and logo": "image", "Contact details": "phone", "Going live": "eye", "Menu and footer": "menu",
  "Top of the page": "home", "Main photo": "image", "Links under the photo": "external", "Section titles": "edit", Questions: "help",
  "First section": "image", "What you will find here": "grid", "Answer sheet": "check", "Note at the end": "info",
  "Contact card": "mail", "Card at the end": "image", Comparison: "chart", "Official papers box": "external", Text: "edit",
  Name: "cap", Photo: "image", "About the exam": "info", "Exam pattern": "form", "Links and position": "external",
  "Post and dates": "calendar", "Work and benefits": "check", "Test and pay": "chart", "Form and contact": "form",
};

/** The parts a form is shown in. A field with `group` starts a new one. */
export function sectionsOf({ title, icon, fields }: { title: string; icon: IconName; fields: Field[] }): Section[] {
  const sections: Section[] = [];
  for (const f of fields) {
    if (f.group || sections.length === 0) {
      const name = f.group ?? title;
      sections.push({ key: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: name, icon: sectionIcons[name] ?? icon, fields: [] });
    }
    sections.at(-1)!.fields.push(f);
  }
  return sections;
}

/** Every text inside a value, however deep it sits. Addresses and files are left out. */
export function wordsIn(value: unknown): string[] {
  if (typeof value === "string") return value.trim() && !/^(\/|https?:)/.test(value) ? [value.trim()] : [];
  return value && typeof value === "object" ? Object.values(value).flatMap(wordsIn) : [];
}

/** Limits for uploads. The server signs them into the upload token, so ImageKit enforces them as well. */
export const uploads = {
  image: { types: ["image/jpeg", "image/png", "image/webp"], ext: ["jpg", "jpeg", "png", "webp"], maxMb: 5, folder: "/apj/images", label: "JPG, PNG or WebP up to 5 MB" },
  pdf: { types: ["application/pdf"], ext: ["pdf"], maxMb: 25, folder: "/apj/pdfs", label: "PDF up to 25 MB" },
} as const;
export type UploadKind = keyof typeof uploads;
