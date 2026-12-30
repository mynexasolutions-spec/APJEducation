import { getContent, getVacancies } from "@/lib/content";
import { countdown, longDate, todayIST } from "@/lib/dates";
import Announcements, { type Announcement } from "./Announcements";

/** The band above the header. Its messages come from the dashboard, and open vacancies can add themselves. */
export default async function AnnouncementBar() {
  const [bar, vacancies] = await Promise.all([getContent("announcements"), getVacancies()]);
  if (!bar.show) return null;
  const today = todayIST();
  const items: Announcement[] = bar.items.filter((i) => !i.until || i.until >= today).map(({ text, href }) => ({ text, href }));
  if (bar.vacancies) {
    for (const v of vacancies.filter((x) => x.formOpen && x.lastDate >= today)) {
      items.push({ text: `Vacancy: ${v.title}. Last date to apply: ${longDate(v.lastDate)} (${countdown(v.lastDate, today)})`, href: `/vacancies/${v.slug}` });
    }
  }
  return items.length > 0 ? <Announcements items={items} /> : null;
}
