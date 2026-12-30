import type { Metadata } from "next";
import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import ResourceBrowser, { AllResources } from "@/components/ResourceBrowser";
import { getBooklets, getContent, getExams } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("booklets");
  return { title, description };
}

export default async function BookletsPage() {
  const [c, exams, booklets] = await Promise.all([getContent("booklets"), getExams(), getBooklets()]);
  const lists = { kind: "booklets" as const, booklets, exams: exams.map(({ slug, short, name, nameHi, field }) => ({ slug, short, name, nameHi, field })) };
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
        <Suspense fallback={<AllResources {...lists} />}><ResourceBrowser {...lists} /></Suspense>
      </div>
    </>
  );
}
