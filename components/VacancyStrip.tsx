import Link from "next/link";
import { countdown, longDate, todayIST } from "@/lib/dates";
import { getVacancies } from "@/lib/content";
import Icon from "./Icon";

/** Vacancies that still take applications, as a band on the home page. Nothing is shown when there are none. */
export default async function VacancyStrip() {
  const today = todayIST();
  const open = (await getVacancies()).filter((v) => v.lastDate >= today).slice(0, 2);
  if (open.length === 0) return null;
  return (
    <section aria-label="Vacancies" className="bg-navy-deep text-white">
      <ul className="wrap divide-y divide-white/15">
        {open.map((v) => (
          <li key={v.id} className="flex flex-wrap items-center gap-x-6 gap-y-4 py-6">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-[#f3cf74] text-[#f3cf74]"><Icon name="briefcase" className="h-7 w-7" /></span>
            <div className="min-w-0 flex-1 basis-64">
              <h2 className="text-2xl font-extrabold leading-tight">Vacancy: {v.title} <span lang="hi" className="text-xl font-semibold text-[#f3cf74]">{v.titleHi}</span></h2>
              <p className="text-lg text-[#dbe7f2]">{[v.openings, v.organization].filter(Boolean).join(", ")}</p>
            </div>
            <p className="leading-snug"><span className="block text-[#dbe7f2]">Last date to apply</span><strong className="font-display text-xl">{longDate(v.lastDate)}</strong> <span className="font-semibold text-[#f3cf74]">({countdown(v.lastDate, today)})</span></p>
            <Link href={`/vacancies/${v.slug}`} className="btn-main min-h-12 px-7">Read and apply</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
