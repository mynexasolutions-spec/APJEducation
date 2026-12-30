import Link from "next/link";
import { countdown, longDate, todayIST } from "@/lib/dates";
import { getVacancies } from "@/lib/content";
import { whatsappLink } from "@/lib/vacancy-options";
import Icon from "./Icon";

/** Vacancies on the home page: the one that closes first in full, the others as one line each. Nothing is shown when none is open. */
export default async function VacancyFeature() {
  const today = todayIST();
  const [first, ...others] = (await getVacancies()).filter((v) => v.lastDate >= today);
  if (!first) return null;
  const v = first;
  return (
    <section aria-label="Vacancies" className="bg-navy-deep text-white">
      <div className="wrap grid items-center gap-x-14 gap-y-8 py-12 sm:py-14 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl">Vacancy: <span className="text-[#f3cf74]">{v.title}</span></h2>
          {v.titleHi && <p lang="hi" className="mt-2 font-display text-2xl font-semibold text-[#dbe7f2]">{v.titleHi}</p>}
          <p className="mt-5 text-xl font-semibold">{v.openings}</p>
          <p className="text-lg text-[#dbe7f2]">{v.organization}</p>
          {v.testText && <p className="mt-4 max-w-lg text-lg text-[#dbe7f2]"><strong className="font-semibold text-white">Written test:</strong> {v.testText}</p>}
          <div className="mt-7 flex flex-wrap gap-3">
            {v.formOpen
              ? <><Link href={`/vacancies/${v.slug}#apply`} className="btn-main min-h-12 px-7"><Icon name="form" /> Apply now</Link><Link href={`/vacancies/${v.slug}`} className="btn-quiet min-h-12">Read the details</Link></>
              : <Link href={`/vacancies/${v.slug}`} className="btn-main min-h-12 px-7">Read the details</Link>}
            {v.whatsapp && <a href={whatsappLink(v.whatsapp, `Hello, I have a question about the ${v.title} vacancy.`)} target="_blank" rel="noopener noreferrer" className="btn min-h-12 border border-white/40 hover:border-[#f3cf74]"><Icon name="chat" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>}
          </div>
        </div>

        <div className="overflow-clip rounded-2xl bg-white text-ink">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-linear-to-r from-[#e3b03c] to-[#f6da8a] px-5 py-5 text-navy-deep sm:px-7">
            <p className="leading-tight"><span className="block font-semibold">Last date to apply</span><time dateTime={v.lastDate} className="font-display text-2xl font-extrabold sm:text-3xl">{longDate(v.lastDate)}</time></p>
            <p className="rounded-full bg-navy-deep px-4 py-1.5 font-display text-lg font-bold text-white">{countdown(v.lastDate, today)}</p>
          </div>
          {v.dates.length > 0 && (
            <dl className="grid gap-x-6 gap-y-3 border-b border-line px-5 py-5 min-[420px]:grid-cols-3 sm:px-7">
              {v.dates.map((d, i) => <div key={`${d.label}${i}`} className="max-[419px]:flex max-[419px]:justify-between max-[419px]:gap-4"><dt className="text-muted">{d.label}</dt><dd className="font-semibold leading-snug text-navy"><time dateTime={d.date}>{longDate(d.date)}</time></dd></div>)}
            </dl>
          )}
          {v.grades.length > 0 && (
            <div className="px-5 py-5 sm:px-7 sm:pb-7">
              <h3 className="text-xl font-bold text-navy">Monthly pay by marks</h3>
              <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {v.grades.map((g) => (
                  <li key={g.grade} className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-brick font-display text-lg font-extrabold text-brick"><span className="sr-only">Grade </span>{g.grade}</span>
                    <span className="leading-snug"><strong className="block font-semibold text-navy">{g.pay}</strong><span className="text-muted">{g.marks}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {others.length > 0 && (
        <div className="border-t border-white/15">
          <ul className="wrap divide-y divide-white/15">
            {others.slice(0, 3).map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4">
                <Link href={`/vacancies/${o.slug}`} className="text-xl font-bold underline decoration-white/40 underline-offset-4 hover:decoration-white">{o.title}</Link>
                <span className="text-[#dbe7f2]">Last date: {longDate(o.lastDate)} <strong className="text-[#f3cf74]">({countdown(o.lastDate, today)})</strong></span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
