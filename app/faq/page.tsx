import type { Metadata } from "next";
import Link from "next/link";
import FaqEntry from "@/components/FaqEntry";
import FeatureCard from "@/components/FeatureCard";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import { faqTopics } from "@/data/faq";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Questions and Answers", description: `Common questions about using ${site.name}.` };

export default function FaqPage() {
  return (
    <>
      <PageBanner title="Questions and Answers" titleHi="सवाल और जवाब" intro="Short answers to what students ask most often." />

      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
        <nav aria-label="Topics">
          <ul className="enter grid gap-3 md:grid-cols-3 md:gap-4">
            {faqTopics.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="group flex h-full items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-[0_24px_48px_-32px_rgb(15_41_71/0.7)] transition-colors duration-300 hover:border-navy sm:p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-brick text-brick transition-colors duration-300 group-hover:bg-brick group-hover:text-white"><Icon name={t.icon} className="h-6 w-6" /></span>
                  <span>
                    <span className="block font-display text-lg font-bold leading-tight text-navy">{t.title}</span>
                    <span className="block text-muted">{t.items.length} questions</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {faqTopics.map((t, ti) => (
          <section key={t.id} id={t.id} aria-labelledby={`${t.id}-title`} className="grid gap-5 pt-12 lg:grid-cols-[17rem_1fr] lg:gap-12">
            <h2 id={`${t.id}-title`} className="self-start border-l-4 border-gold pl-4 text-2xl font-extrabold leading-tight text-navy lg:sticky lg:top-36">
              {t.title}
              <span lang="hi" className="mt-0.5 block text-lg font-semibold text-muted">{t.titleHi}</span>
            </h2>
            <div className="space-y-3">
              {t.items.map((item, i) => (
                <FaqEntry key={item.q} item={item} open={ti === 0 && i === 0} />
              ))}
            </div>
          </section>
        ))}

        <div className="mt-14">
          <FeatureCard image="/images/faq.jpg" imageAlt="A student reading on a phone at a study desk" title="Did not find your answer?" titleHi="जवाब नहीं मिला?">
            <p className="mt-3 text-lg text-[#dbe7f2]">Write to us with the name of your exam and what you are looking for.</p>
            <p className="mt-6"><Link href="/contact" className="btn-main min-h-12 px-7"><Icon name="mail" /> Ask your question</Link></p>
          </FeatureCard>
        </div>
      </div>
    </>
  );
}
