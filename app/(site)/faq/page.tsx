import type { Metadata } from "next";
import Link from "next/link";
import FaqEntry from "@/components/FaqEntry";
import FeatureCard from "@/components/FeatureCard";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import { getContent, getFaq } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("faq");
  return { title, description };
}

export default async function FaqPage() {
  const [c, topics] = await Promise.all([getContent("faq"), getFaq()]);
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />

      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
        <nav aria-label="Topics">
          <ul className="enter grid gap-3 md:grid-cols-3 md:gap-4">
            {topics.map((t) => (
              <li key={t.slug}>
                <a href={`#${t.slug}`} className="group flex h-full items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-[0_24px_48px_-32px_rgb(15_41_71/0.7)] transition-colors duration-300 hover:border-navy sm:p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-brick text-brick transition-colors duration-300 group-hover:bg-brick group-hover:text-white"><Icon name={t.icon} className="h-6 w-6" /></span>
                  <span>
                    <span className="block font-display text-lg font-bold leading-tight text-navy">{t.title}</span>
                    <span className="block text-muted">{t.items.length} {t.items.length === 1 ? "question" : "questions"}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {topics.map((t, ti) => (
          <section key={t.slug} id={t.slug} aria-labelledby={`${t.slug}-title`} className="grid gap-5 pt-12 lg:grid-cols-[17rem_1fr] lg:gap-12">
            <h2 id={`${t.slug}-title`} className="self-start border-l-4 border-gold pl-4 text-2xl font-extrabold leading-tight text-navy lg:sticky lg:top-36">
              {t.title}
              <span lang="hi" className="mt-0.5 block text-lg font-semibold text-muted">{t.titleHi}</span>
            </h2>
            <div className="space-y-3">
              {t.items.map((item, i) => (
                <FaqEntry key={item.id} item={item} open={ti === 0 && i === 0} />
              ))}
            </div>
          </section>
        ))}

        <div className="mt-14">
          <FeatureCard image={c.image} imageAlt={c.imageAlt} title={c.askTitle} titleHi={c.askTitleHi}>
            <p className="mt-3 text-lg text-[#dbe7f2]">{c.askText}</p>
            <p className="mt-6"><Link href="/contact" className="btn-main min-h-12 px-7"><Icon name="mail" /> {c.askButton}</Link></p>
          </FeatureCard>
        </div>
      </div>
    </>
  );
}
