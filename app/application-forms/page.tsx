import type { Metadata } from "next";
import FormList from "@/components/FormList";
import Guidelines from "@/components/Guidelines";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { applicationForms } from "@/data/forms";
import { site } from "@/data/site";
import { longDate, todayIST } from "@/lib/dates";

export const revalidate = 3600; // keeps the open/closed labels current
export const metadata: Metadata = { title: "Application Forms", description: "Official application links and last dates for UPSC, NEET, JEE, SSC, banking, railway, NDA and CTET." };

export default function ApplicationFormsPage() {
  const today = todayIST();
  const dated = applicationForms.filter((f) => f.opens && f.closes);
  const waiting = applicationForms.filter((f) => !f.opens || !f.closes);
  return (
    <>
      <PageBanner title="Application Forms" titleHi="आवेदन पत्र" intro="Every link opens the official website of the examination body. We never collect forms or fees." />
      <div className="wrap py-12">
        <section>
          <SectionHeading title="Dates announced" titleHi="घोषित तिथियाँ" />
          <FormList forms={dated} today={today} />
        </section>
        {waiting.length > 0 && (
          <section className="mt-12">
            <SectionHeading title="Waiting for dates" titleHi="तिथियाँ अभी घोषित नहीं" />
            <FormList forms={waiting} today={today} />
          </section>
        )}
        <p className="mt-6 text-muted">Dates last checked on {longDate(site.datesCheckedOn)}. They can change, so confirm them on the official website.</p>
      </div>
      <Guidelines />
    </>
  );
}
