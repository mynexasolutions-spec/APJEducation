import type { Metadata } from "next";
import Link from "next/link";
import FeatureCard from "@/components/FeatureCard";
import NoticeList from "@/components/NoticeList";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { longDate } from "@/lib/dates";
import { getContent, getExams, getNotices } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("notices");
  return { title, description };
}

export default async function NoticesPage() {
  const [c, notices, exams] = await Promise.all([getContent("notices"), getNotices(), getExams()]);
  const [latest, ...older] = notices;
  const exam = exams.find((e) => e.slug === latest?.exam?.slug);
  // The newest notice gets the large card when it belongs to an exam, because the photo comes from the exam.
  const featured = latest && exam;
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      {featured && (
        <div className="wrap enter relative -mt-3 sm:-mt-6">
          <FeatureCard image={exam.image} imageAlt={exam.imageAlt} lead={`Newest, ${longDate(latest.date)}`} title={latest.title} titleHi={latest.titleHi} priority>
            <p className="mt-3 text-lg text-[#dbe7f2]">{latest.body}</p>
            <p className="mt-6"><Link href={`/notices/${latest.slug}`} className="btn-main">Read this notice</Link></p>
          </FeatureCard>
        </div>
      )}
      {(older.length > 0 || !featured) && <section className="wrap py-14">
        <SectionHeading title={featured ? "More notices" : "All notices"} titleHi={featured ? "अन्य सूचनाएँ" : "सभी सूचनाएँ"} />
        <NoticeList items={featured ? older : notices} wide />
        {notices.length === 0 && <p>No notices right now. Please check again soon.</p>}
      </section>}
    </>
  );
}
