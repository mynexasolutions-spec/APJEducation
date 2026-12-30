import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import TextSections from "@/components/TextSections";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("privacy");
  return { title, description };
}

export default async function PrivacyPage() {
  const c = await getContent("privacy");
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      <TextSections updated={c.updated} sections={c.sections} />
    </>
  );
}
