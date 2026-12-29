import type { Metadata } from "next";
import Link from "next/link";
import FeatureCard from "@/components/FeatureCard";
import NoticeList from "@/components/NoticeList";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { examBySlug } from "@/data/exams";
import { notices } from "@/data/notices";
import { longDate } from "@/lib/dates";

export const metadata: Metadata = { title: "Notices", description: "Latest notices about applications, admit cards and exam dates." };

export default function NoticesPage() {
  const [latest, ...older] = notices;
  const exam = latest?.exam && examBySlug(latest.exam);
  // The newest notice gets the large card when it belongs to an exam, because the photo comes from the exam.
  const featured = latest && exam;
  return (
    <>
      <PageBanner title="Notices" titleHi="सूचनाएँ" intro="Updates about applications, admit cards and exam dates, each with a link to the official website." />
      {featured && (
        <div className="wrap enter relative -mt-3 sm:-mt-6">
          <FeatureCard image={exam.image} imageAlt={exam.imageAlt} lead={`Newest, ${longDate(latest.date)}`} title={latest.title} titleHi={latest.titleHi} priority>
            <p className="mt-3 text-lg text-[#dbe7f2]">{latest.body}</p>
            <p className="mt-6"><Link href={`/notices/${latest.id}`} className="btn-main">Read this notice</Link></p>
          </FeatureCard>
        </div>
      )}
      <section className="wrap py-14">
        <SectionHeading title={featured ? "More notices" : "All notices"} titleHi={featured ? "अन्य सूचनाएँ" : "सभी सूचनाएँ"} />
        <NoticeList items={featured ? older : notices} wide />
      </section>
    </>
  );
}
