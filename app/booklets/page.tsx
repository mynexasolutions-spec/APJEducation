import type { Metadata } from "next";
import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import ResourceBrowser, { AllResources } from "@/components/ResourceBrowser";

export const metadata: Metadata = { title: "Booklets", description: "Short revision booklets in PDF for competitive exams, free to download." };

export default function BookletsPage() {
  return (
    <>
      <PageBanner title="Booklets" titleHi="पुस्तिकाएँ" intro="Short notes, formulas and practice questions for quick revision before the exam." />
      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
        <Suspense fallback={<AllResources kind="booklets" />}><ResourceBrowser kind="booklets" /></Suspense>
      </div>
    </>
  );
}
