import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import TextSections from "@/components/TextSections";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("terms");
  return { title, description };
}

export default async function TermsPage() {
  const c = await getContent("terms");
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      <TextSections updated={c.updated} sections={c.sections} />
    </>
  );
}
