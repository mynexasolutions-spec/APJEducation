import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Icon, { type IconName } from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import SampleTag from "@/components/SampleTag";
import { getContent, getExams, getSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("contact");
  return { title, description };
}

export default async function ContactPage() {
  const [c, site, exams] = await Promise.all([getContent("contact"), getSite(), getExams()]);
  // Phone and email become tappable once the real details are in place.
  const rows: { icon: IconName; label: string; value: string; href?: string }[] = [
    { icon: "phone", label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "pin", label: "Address", value: site.address },
    { icon: "clock", label: "Office hours", value: site.hours },
  ];

  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />

      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
          <div className="enter grid overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] lg:grid-cols-[1fr_1.35fr]">
            <section className="flex flex-col bg-navy-deep text-white">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image src={c.image} alt={c.imageAlt} fill priority quality={90} sizes="(max-width: 1023px) 100vw, 540px" className="settle object-cover" />
              </div>
              <div className="flex-1 border-t-4 border-gold p-6 sm:p-8">
                <h2 className="text-2xl font-extrabold leading-tight">
                  {c.detailsTitle}
                  <span lang="hi" className="block text-lg font-semibold text-[#f3cf74]">{c.detailsTitleHi}</span>
                </h2>
                <dl className="mt-6 space-y-5">
                  {rows.filter((r) => r.value).map((r) => (
                    <div key={r.label} className="relative flex min-h-11 flex-col justify-center pl-[3.75rem]">
                      <dt className="leading-tight text-[#b9cde0]">
                        <span className="absolute left-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#f3cf74]/60 text-[#f3cf74]"><Icon name={r.icon} /></span>
                        {r.label}
                      </dt>
                      <dd className="break-words font-semibold leading-snug">
                        {r.href && !site.contactIsSample ? <a href={r.href} className="underline-offset-4 hover:underline">{r.value}</a> : r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {site.contactIsSample && <p className="mt-6 text-[#dbe7f2]"><SampleTag /> The real details will go here.</p>}
              </div>
            </section>

            <section className="p-6 sm:p-9 lg:p-11">
              <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                {c.formTitle}
                <span lang="hi" className="block text-lg font-semibold text-muted">{c.formTitleHi}</span>
              </h2>
              <ContactForm topics={c.topics} thanks={c.thanks} exams={exams.map(({ slug, short }) => ({ slug, short }))} />
            </section>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.shortcuts.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group flex h-full items-center gap-4 rounded-xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-navy/40 hover:shadow-[0_18px_36px_-24px_rgb(15_41_71/0.7)]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-brick text-brick transition-colors duration-300 group-hover:bg-brick group-hover:text-white"><Icon name={s.icon} className="h-6 w-6" /></span>
                  <span>
                    <span className="block font-display text-lg font-bold leading-tight text-navy underline-offset-4 group-hover:underline">{s.title}</span>
                    <span className="block text-muted">{s.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
      </div>
    </>
  );
}
