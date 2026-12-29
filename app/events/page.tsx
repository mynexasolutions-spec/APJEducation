import type { Metadata } from "next";
import Link from "next/link";
import DateList from "@/components/DateList";
import FeatureCard from "@/components/FeatureCard";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { apjEvents, examDates, type ExamEvent } from "@/data/events";
import { examBySlug } from "@/data/exams";
import { site } from "@/data/site";
import { countdown, longDate, todayIST } from "@/lib/dates";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Events", description: "Upcoming exam dates and free sessions for students." };

export default function EventsPage() {
  const today = todayIST();
  const upcoming = (list: ExamEvent[]) => list.filter((e) => (e.end ?? e.start) >= today);
  const calendar = upcoming(examDates);
  const next = calendar.find((e) => e.start >= today && e.exam);
  const exam = next?.exam && examBySlug(next.exam);
  return (
    <>
      <PageBanner title="Events" titleHi="कार्यक्रम" intro="Exam dates to plan around, and free sessions you can join." />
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
          <SectionHeading title="Exam calendar" titleHi="परीक्षा कैलेंडर" />
          <DateList items={calendar} wide />
          <p className="mt-4 text-muted">Last checked on {longDate(site.datesCheckedOn)}. Confirm on the official website.</p>
        </section>
        <section>
          <SectionHeading title={`${site.name} sessions`} titleHi="निःशुल्क सत्र" />
          <DateList items={upcoming(apjEvents)} wide />
        </section>
      </div>
    </>
  );
}
