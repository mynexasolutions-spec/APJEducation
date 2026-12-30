import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("about");
  return { title, description };
}

export default async function AboutPage() {
  const c = await getContent("about");
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />

      <section className="wrap grid items-center gap-8 pb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="enter relative -mt-3 sm:-mt-6 aspect-[3/2] overflow-hidden rounded-2xl border-b-4 border-gold bg-mist shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)]">
          <Image src={c.image} alt={c.imageAlt} fill priority quality={90} sizes="(max-width: 1023px) 100vw, 660px" className="settle object-cover" />
        </div>
        <div className="space-y-4 text-lg lg:pt-10">
          <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
            {c.heading}
            <span lang="hi" className="mt-1 block text-lg font-semibold text-muted">{c.headingHi}</span>
          </h2>
          <p>{c.text}</p>
          <p lang="hi">{c.textHi}</p>
        </div>
      </section>

      <section className="bg-navy-deep py-12 text-white">
        <div className="wrap">
          <h2 className="reveal text-2xl font-extrabold leading-tight sm:text-3xl">
            {c.offersTitle}
            <span lang="hi" className="mt-0.5 block text-lg font-semibold text-[#f3cf74]">{c.offersTitleHi}</span>
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.offers.map((o) => (
              <li key={o.href} className="reveal">
                <Link href={o.href} className="group flex h-full flex-col rounded-xl border border-white/20 bg-white/5 p-5 transition-colors duration-300 hover:border-[#f3cf74] hover:bg-white/10">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-[#f3cf74]/60 text-[#f3cf74] transition-colors duration-300 group-hover:bg-[#f3cf74] group-hover:text-navy-deep"><Icon name={o.icon} className="h-6 w-6" /></span>
                  <span className="mt-4 font-display text-xl font-bold leading-tight underline-offset-4 group-hover:underline">{o.title}</span>
                  <span className="mt-1 text-[#dbe7f2]">{o.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-14">
        <div className="wrap">
          <SectionHeading title={c.sheetTitle} titleHi={c.sheetTitleHi} />
          {/* Laid out like an OMR sheet, with our own answers filled in. */}
          <ol className="overflow-clip rounded-2xl border border-line bg-white shadow-[0_30px_60px_-44px_rgb(15_41_71/0.7)]">
            {c.answers.map((a, i) => (
              <li key={a.question} className="flex flex-col gap-4 border-b border-line p-5 last:border-b-0 sm:flex-row sm:items-center sm:px-8">
                <span aria-hidden="true" className="hidden w-8 shrink-0 font-display text-2xl font-bold text-brick sm:block">{i + 1}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold leading-snug text-navy sm:text-xl">{a.question}</h3>
                  <p>{a.detail}</p>
                </div>
                <p className="flex shrink-0 gap-6">
                  <span className="sr-only">Our answer: {a.answer}</span>
                  {(["Yes", "No"] as const).map((option) => (
                    <span key={option} aria-hidden="true" className={`flex items-center gap-2 ${option === a.answer ? "font-bold text-navy" : "text-muted"}`}>
                      <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-navy">
                        {option === a.answer && <span className="fill-in h-5 w-5 rounded-full bg-navy" />}
                      </span>
                      {option}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-6 py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
        <div className="max-w-3xl border-l-4 border-brick pl-5 sm:pl-7">
          <h2 className="text-2xl font-extrabold leading-tight text-navy">{c.noteTitle}</h2>
          <p className="mt-2">{c.note}</p>
        </div>
        <p className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-main">Contact us</Link>
          <Link href="/faq" className="btn-quiet">Read common questions</Link>
        </p>
      </section>
    </>
  );
}
