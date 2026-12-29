import type { Metadata } from "next";
import { Suspense } from "react";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import ResourceBrowser, { AllResources } from "@/components/ResourceBrowser";
import { exams } from "@/data/exams";

export const metadata: Metadata = { title: "Question Papers", description: "Free exam question papers in PDF, sorted by exam and year." };

export default function QuestionPapersPage() {
  return (
    <>
      <PageBanner title="Question Papers" titleHi="प्रश्न पत्र" intro="Filter by exam and year, then view the PDF or download it. Every paper has an answer key." />
      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
        <Suspense fallback={<AllResources kind="papers" />}><ResourceBrowser kind="papers" /></Suspense>
        <section className="mt-10 rounded-2xl bg-navy-deep p-6 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            Need the original papers?
            <span lang="hi" className="mt-0.5 block text-lg font-semibold text-[#f3cf74]">असली प्रश्न पत्र चाहिए?</span>
          </h2>
          <p className="mb-5 mt-3 text-lg text-[#dbe7f2]">They are published by the examination bodies. These links open their official websites.</p>
          <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {exams.map((e) => <li key={e.slug}><a href={e.officialPapersUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-2 rounded-lg border border-white/25 px-4 font-semibold transition-colors duration-300 hover:border-[#f3cf74] hover:bg-white/10">{e.short} <Icon name="external" className="h-4 w-4 text-[#f3cf74]" /><span className="sr-only">(opens in a new tab)</span></a></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
