import type { Metadata } from "next";
import Link from "next/link";
import ExamCard from "@/components/ExamCard";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { getContent, getExams } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("exams");
  return { title, description };
}

export default async function ExamsPage() {
  const [c, exams] = await Promise.all([getContent("exams"), getExams()]);
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      <div className="wrap relative -mt-3 grid grid-cols-2 gap-3 pb-14 sm:-mt-6 sm:gap-5 lg:grid-cols-4">
        {exams.map((e) => <ExamCard key={e.slug} exam={e} />)}
      </div>
      <section className="bg-mist">
        <div className="wrap py-14">
          <SectionHeading title={c.compareTitle} titleHi={c.compareTitleHi} />
          <div role="region" aria-label="Exam comparison table" tabIndex={0} className="overflow-x-auto rounded-xl border border-line bg-white shadow-[0_18px_40px_-28px_rgb(15_41_71/0.5)]">
            <table className="w-full min-w-[46rem] text-left">
              <thead className="bg-navy text-white">
                <tr>{["Exam", "Conducted by", "Pattern"].map((h) => <th key={h} scope="col" className="px-5 py-3 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-line">
                {exams.map((e) => (
                  <tr key={e.slug} className="transition-colors hover:bg-[#fdf8ea]">
                    <th scope="row" className="whitespace-nowrap px-5 py-3 font-semibold"><Link href={`/exams/${e.slug}`} className="text-navy underline-offset-4 hover:underline">{e.short}</Link></th>
                    <td className="px-5 py-3">{e.body}</td>
                    <td className="px-5 py-3">{e.stages.filter((s) => s.name !== "Marking").map((s) => s.name).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
