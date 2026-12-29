import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import TextSections from "@/components/TextSections";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Terms and disclaimer", description: `Terms for using ${site.name}, and what it is not.` };

export default function TermsPage() {
  return (
    <>
      <PageBanner title="Terms and disclaimer" titleHi="नियम और अस्वीकरण" intro="Please read this before you rely on anything here." />
      <TextSections
        updated="29 December 2026"
        sections={[
          ["Not a government website", [`${site.name} is independent. It is not run by, approved by or linked to UPSC, NTA, SSC, IBPS, the Railway Recruitment Boards, CBSE or any ministry.`]],
          ["Dates, links and rules", ["We try to keep dates, links and exam patterns correct, but they can change without notice. The official notification is always final. Check it before you apply, pay or travel."]],
          ["Using the files", ["You may download, print and share the files for your own study. Please do not sell them.", "Files marked “Sample” are practice material written by us. They are not official question papers."]],
          ["Names and copyright", ["Exam names belong to their owners and are used only to identify the exam. If you own any material on this website and want it removed, write to us through the contact page."]],
        ]}
      />
    </>
  );
}
