import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import VacancyForm from "@/components/VacancyForm";
import { countdown, longDate, todayIST } from "@/lib/dates";
import { getVacancies } from "@/lib/content";
import { MIN_AGE, whatsappLink, yearsBefore } from "@/lib/vacancy-options";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 3600; // closes the form after the last date

export async function generateStaticParams() {
  return (await getVacancies()).map((v) => ({ slug: v.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = (await getVacancies()).find((x) => x.slug === slug);
  return v ? { title: `${v.title} vacancy`, description: `${v.openings || v.title}, ${v.organization}. Last date to apply: ${longDate(v.lastDate)}.` } : { title: "Page not found" };
}

export default async function VacancyPage({ params }: Props) {
  const { slug } = await params;
  const v = (await getVacancies()).find((x) => x.slug === slug);
  if (!v) notFound();
  const today = todayIST();
  const inTime = v.lastDate >= today;
  const open = inTime && v.formOpen;
  const chat = v.whatsapp && whatsappLink(v.whatsapp, `Hello, I have a question about the ${v.title} vacancy.`);
  return (
    <>
      <PageBanner title={v.title} titleHi={v.titleHi} intro={`${v.organization}${v.registration ? ` (${v.registration})` : ""}`} parent={{ label: "Vacancies", href: "/vacancies" }} />
      <section aria-label="Important dates" className="bg-navy-deep text-white">
        <div className="wrap py-7">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {[{ label: inTime ? "Last date to apply" : "Applications closed on", date: v.lastDate }, ...v.dates].map((d, i) => (
              <div key={`${d.label}${i}`} className="border-l-4 border-gold pl-4">
                <dt className="text-[#dbe7f2]">{d.label}</dt>
                <dd className="font-display text-xl font-extrabold leading-tight sm:text-2xl"><time dateTime={d.date}>{longDate(d.date)}</time></dd>
                {i === 0 && inTime && <dd className="font-semibold text-[#f3cf74]">{countdown(v.lastDate, today)}</dd>}
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {open && <a href="#apply" className="btn-main min-h-12 px-7"><Icon name="form" /> Fill the form</a>}
            {chat && <a href={chat} target="_blank" rel="noopener noreferrer" className="btn-quiet min-h-12"><Icon name="chat" /> WhatsApp {v.whatsapp}<span className="sr-only"> (opens in a new tab)</span></a>}
            <span className="text-lg text-[#dbe7f2]">{v.openings}</span>
          </div>
        </div>
      </section>

      <div className="wrap grid items-start gap-x-12 gap-y-12 py-12 sm:py-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-12">
          {v.duties.length > 0 && (
            <section>
              <SectionHeading title="The work" titleHi="काम" />
              <ul className="space-y-3 text-lg">{v.duties.map((d) => <Point key={d}>{d}</Point>)}</ul>
            </section>
          )}
          {v.benefits.length > 0 && (
            <section>
              <SectionHeading title="Benefits" titleHi="लाभ" />
              <div className="grid gap-4 sm:grid-cols-2">
                {v.benefits.map((b, i) => (
                  <div key={b.title} className={`reveal rounded-xl border border-line bg-white p-5 sm:p-6 ${i === v.benefits.length - 1 && i % 2 === 0 ? "sm:col-span-2" : ""}`}>
                    <h3 className="mb-3 text-xl font-bold text-navy">{b.title}</h3>
                    <ul className="space-y-2">{b.points.map((p) => <Point key={p}>{p}</Point>)}</ul>
                  </div>
                ))}
              </div>
            </section>
          )}
          {(v.testText || v.testFacts.length > 0) && (
            <section>
              <SectionHeading title="Written test" titleHi="लिखित परीक्षा" />
              <p className="text-lg">{v.testText}</p>
              <dl className="mt-5 grid gap-3 min-[420px]:grid-cols-3">
                {v.testFacts.map((f) => <div key={f.label} className="flex flex-col-reverse rounded-xl bg-mist p-4 sm:p-5"><dt className="text-muted">{f.label}</dt><dd className="font-display text-2xl font-extrabold leading-tight text-navy">{f.value}</dd></div>)}
              </dl>
            </section>
          )}
        </div>

        {v.grades.length > 0 && (
          <aside aria-label="Monthly pay by marks" className="overflow-clip rounded-2xl bg-navy-deep text-white lg:sticky lg:top-36">
            <h2 className="border-b-4 border-gold px-6 py-5 text-2xl font-extrabold">Monthly pay by marks<span lang="hi" className="block text-lg font-semibold text-[#f3cf74]">अंकों के अनुसार मासिक वेतन</span></h2>
            <ul className="divide-y divide-white/15 px-6">
              {v.grades.map((g) => (
                <li key={g.grade} className="flex items-center gap-4 py-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-[#f3cf74] font-display text-xl font-extrabold text-[#f3cf74]"><span className="sr-only">Grade </span>{g.grade}</span>
                  <span className="leading-snug"><strong className="block font-semibold">{g.pay}</strong><span className="text-[#dbe7f2]">{g.marks}</span></span>
                </li>
              ))}
            </ul>
            {v.payNote && <p className="border-t border-white/15 px-6 py-5 text-[#dbe7f2]">{v.payNote}</p>}
          </aside>
        )}
      </div>

      <section id="apply" className="border-t border-line bg-mist">
        <div className="wrap py-12 sm:py-14">
          <div className="mx-auto max-w-4xl">
            {open ? (
              <>
                <SectionHeading title="Application form" titleHi="आवेदन फ़ॉर्म" />
                <VacancyForm
                  vacancy={{ slug: v.slug, title: v.title, question: v.question, declaration: v.declaration, thanks: v.thanks, whatsapp: v.whatsapp }}
                  latestBirth={yearsBefore(today, MIN_AGE)}
                  lastDate={longDate(v.lastDate)}
                />
              </>
            ) : (
              <div className="rounded-2xl border border-line bg-white p-7 text-center sm:p-10">
                <h2 className="text-2xl font-extrabold text-navy">{inTime ? "The online form is not open" : "Applications are closed"}</h2>
                <p className="mt-2 text-lg">{inTime ? "Please contact us to ask how to apply." : `The last date was ${longDate(v.lastDate)}.`}</p>
                <p className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/vacancies" className="btn-main">All vacancies</Link><Link href="/contact" className="btn-quiet">Contact us</Link></p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

const Point = ({ children }: { children: string }) => (
  <li className="flex gap-3"><span aria-hidden="true" className="mt-1.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 border-brick"><span className="fill-in h-2 w-2 rounded-full bg-brick" /></span><span>{children}</span></li>
);
