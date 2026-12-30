import type { Metadata } from "next";
import Link from "next/link";
import DateList from "@/components/DateList";
import FeatureCard from "@/components/FeatureCard";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { countdown, longDate, todayIST } from "@/lib/dates";
import { getContent, getEvents, getExams, getSite } from "@/lib/content";

export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("events");
  return { title, description };
}

export default async function EventsPage() {
  const [c, site, events, exams] = await Promise.all([getContent("events"), getSite(), getEvents(), getExams()]);
  const today = todayIST();
  const upcoming = events.filter((e) => (e.end ?? e.start) >= today);
  const calendar = upcoming.filter((e) => e.kind === "exam");
  const sessions = upcoming.filter((e) => e.kind === "session");
  const next = calendar.find((e) => e.start >= today && e.exam);
  const exam = exams.find((e) => e.slug === next?.exam?.slug);
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      {next && exam && (
        <div className="wrap enter relative -mt-3 sm:-mt-6">
          <FeatureCard image={exam.image} imageAlt={exam.imageAlt} lead={countdown(next.start, today)} title={next.title} priority>
            <p className="mt-3 text-lg">{longDate(next.start)}</p>
            <p className="text-lg text-[#dbe7f2]">{next.detail}</p>
            <p className="mt-6 flex flex-wrap gap-3">
              <Link href="/application-forms" className="btn-main">See form links</Link>
              <Link href={`/exams/${exam.slug}`} className="btn-quiet">About {exam.short}</Link>
            </p>
          </FeatureCard>
        </div>
      )}
      <div className="wrap space-y-14 py-14">
        <section>
          <SectionHeading title={c.calendarTitle} titleHi={c.calendarTitleHi} />
          <DateList items={calendar} wide />
          <p className="mt-4 text-muted">Last checked on {longDate(site.datesCheckedOn)}. Confirm on the official website.</p>
        </section>
        <section>
          <SectionHeading title={c.sessionsTitle} titleHi={c.sessionsTitleHi} />
          <DateList items={sessions} wide />
        </section>
      </div>
    </>
  );
}
