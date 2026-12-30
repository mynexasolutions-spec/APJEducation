import type { Metadata } from "next";
import { Suspense } from "react";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import ResourceBrowser, { AllResources } from "@/components/ResourceBrowser";
import { getContent, getExams, getPapers } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("papers");
  return { title, description };
}

export default async function QuestionPapersPage() {
  const [c, exams, papers] = await Promise.all([getContent("papers"), getExams(), getPapers()]);
  const lists = { kind: "papers" as const, papers, exams: exams.map(({ slug, short, name, nameHi, field }) => ({ slug, short, name, nameHi, field })) };
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
        <Suspense fallback={<AllResources {...lists} />}><ResourceBrowser {...lists} /></Suspense>
        <section className="mt-10 rounded-2xl bg-navy-deep p-6 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            {c.officialTitle}
            <span lang="hi" className="mt-0.5 block text-lg font-semibold text-[#f3cf74]">{c.officialTitleHi}</span>
          </h2>
          <p className="mb-5 mt-3 text-lg text-[#dbe7f2]">{c.officialText}</p>
          <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {exams.map((e) => <li key={e.slug}><a href={e.officialPapersUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-2 rounded-lg border border-white/25 px-4 font-semibold transition-colors duration-300 hover:border-[#f3cf74] hover:bg-white/10">{e.short} <Icon name="external" className="h-4 w-4 text-[#f3cf74]" /><span className="sr-only">(opens in a new tab)</span></a></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
