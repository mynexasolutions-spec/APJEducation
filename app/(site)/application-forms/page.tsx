import type { Metadata } from "next";
import FormList from "@/components/FormList";
import Guidelines from "@/components/Guidelines";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { longDate, todayIST } from "@/lib/dates";
import { getContent, getForms, getSite } from "@/lib/content";

export const revalidate = 3600; // keeps the open/closed labels current
export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("forms");
  return { title, description };
}

export default async function ApplicationFormsPage() {
  const [c, site, forms] = await Promise.all([getContent("forms"), getSite(), getForms()]);
  const today = todayIST();
  const dated = forms.filter((f) => f.opens && f.closes);
  const waiting = forms.filter((f) => !f.opens || !f.closes);
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      <div className="wrap py-12">
        {dated.length > 0 && (
          <section>
            <SectionHeading title={c.datedTitle} titleHi={c.datedTitleHi} />
            <FormList forms={dated} today={today} />
          </section>
        )}
        {waiting.length > 0 && (
          <section className={dated.length > 0 ? "mt-12" : ""}>
            <SectionHeading title={c.waitingTitle} titleHi={c.waitingTitleHi} />
            <FormList forms={waiting} today={today} />
          </section>
        )}
        <p className="mt-6 text-muted">Dates last checked on {longDate(site.datesCheckedOn)}. They can change, so confirm them on the official website.</p>
      </div>
      <Guidelines />
    </>
  );
}
