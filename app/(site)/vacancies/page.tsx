import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import { countdown, longDate, todayIST } from "@/lib/dates";
import { getContent, getVacancies } from "@/lib/content";

export const revalidate = 3600; // keeps the countdown current
export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getContent("vacancies");
  return { title, description };
}

export default async function VacanciesPage() {
  const [c, vacancies] = await Promise.all([getContent("vacancies"), getVacancies()]);
  const today = todayIST();
  return (
    <>
      <PageBanner title={c.title} titleHi={c.titleHi} intro={c.intro} />
      <div className="wrap py-12 sm:py-14">
        {vacancies.length === 0 && <p>No vacancies right now. Please check again soon.</p>}
        <ul className="grid gap-5">
          {vacancies.map((v) => {
            const open = v.lastDate >= today;
            return (
              <li key={v.id} className="reveal grid overflow-clip rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-32px_rgb(15_41_71/0.7)] md:grid-cols-[15rem_1fr]">
                <div className={`flex flex-col justify-center gap-1 p-6 text-white ${open ? "bg-navy" : "bg-[#51607a]"}`}>
                  <Icon name="briefcase" className="h-8 w-8 text-[#f3cf74]" />
                  <span className="mt-2">{open ? "Last date to apply" : "Closed on"}</span>
                  <time dateTime={v.lastDate} className="font-display text-2xl font-extrabold leading-tight">{longDate(v.lastDate)}</time>
                  {open && <span className="font-semibold text-[#f3cf74]">{countdown(v.lastDate, today)}</span>}
                </div>
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl"><Link href={`/vacancies/${v.slug}`} className="underline-offset-4 hover:underline">{v.title}</Link></h2>
                  <p lang="hi" className="text-lg font-semibold text-brick">{v.titleHi}</p>
                  <p className="mt-2 text-lg">{v.organization}</p>
                  <p className="text-muted">{v.openings}</p>
                  <p className="mt-5"><Link href={`/vacancies/${v.slug}`} className="btn-main">{open && v.formOpen ? "Read and apply" : "Read the details"}</Link></p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
