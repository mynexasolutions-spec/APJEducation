import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import BookletCover from "@/components/BookletCover";
import DateList from "@/components/DateList";
import ExamCard from "@/components/ExamCard";
import FaqEntry from "@/components/FaqEntry";
import Guidelines from "@/components/Guidelines";
import Icon from "@/components/Icon";
import NoticeList from "@/components/NoticeList";
import SampleTag from "@/components/SampleTag";
import SectionHeading from "@/components/SectionHeading";
import VacancyFeature from "@/components/VacancyFeature";
import { getBooklets, getContent, getEvents, getExams, getFaq, getNotices, getPapers } from "@/lib/content";
import { countdown, longDate, todayIST } from "@/lib/dates";

export const revalidate = 3600; // keeps "upcoming" dates current

export default async function Home() {
  const [c, exams, papers, booklets, events, notices, topics] = await Promise.all([
    getContent("home"), getExams(), getPapers(), getBooklets(), getEvents(), getNotices(), getFaq(),
  ]);
  const paperYears = [...new Set(papers.map((p) => p.year))].sort((a, b) => b - a).slice(0, 5);
  const questions = topics.flatMap((t) => t.items).filter((i) => i.onHome);
  const today = todayIST();
  const upcoming = events.filter((e) => e.kind === "exam" && (e.end ?? e.start) >= today).slice(0, 4);
  const next = upcoming.find((e) => e.start >= today);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#e5eef5]">
        {/* The photo keeps its own 3:2 shape: a full-height backdrop on wide screens,
            a framed photo beside the text on small laptops, and below the text on phones. */}
        <div className="absolute inset-y-0 right-0 -z-10 hidden aspect-[3/2] h-full overflow-hidden xl:block">
          <Image src={c.heroImage} alt={c.heroImageAlt} fill priority quality={90} sizes="(max-width: 1279px) 1px, 1000px" className="settle object-cover" />
          <div className="absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-[#e5eef5] to-transparent" />
        </div>
        <div className="wrap relative py-12 sm:py-16 lg:py-28">
          <div className="max-w-xl lg:max-xl:max-w-[46%]">
            <h1 className="enter text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl xl:text-6xl">
              {c.heading} <span className="text-brick">{c.headingHighlight}</span>
            </h1>
            <p lang="hi" style={{ "--delay": "90ms" } as CSSProperties} className="enter mt-3 font-display text-xl font-semibold text-navy-deep sm:text-2xl">{c.headingHi}</p>
            <p style={{ "--delay": "160ms" } as CSSProperties} className="enter mt-4 max-w-md text-lg">{c.intro}</p>
            <form action="/question-papers" style={{ "--delay": "230ms" } as CSSProperties} className="enter mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
              <label className="relative flex-1">
                <span className="sr-only">Search question papers</span>
                <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                <input type="search" name="q" maxLength={80} placeholder={c.searchHint} className="field min-h-12 pl-11" />
              </label>
              <button type="submit" className="btn-main min-h-12">Find papers</button>
            </form>
          </div>
          <div className="relative -mx-4 mt-8 aspect-[3/2] overflow-hidden sm:mx-0 sm:rounded-xl lg:absolute lg:right-8 lg:top-1/2 lg:mt-0 lg:w-[47%] lg:-translate-y-1/2 lg:shadow-[0_30px_60px_-30px_rgb(15_41_71/0.6)] xl:hidden">
            <Image src={c.heroImage} alt={c.heroImageAlt} fill quality={90} sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 47vw, 1px" className="object-cover" />
          </div>
          {next && (
            <Link
              href="/events"
              style={{ "--delay": "420ms" } as CSSProperties}
              className="enter group relative mt-6 flex max-w-lg items-center gap-4 rounded-lg border-l-4 border-gold bg-white/95 px-5 py-4 shadow-[0_18px_40px_-18px_rgb(15_41_71/0.55)] lg:absolute lg:bottom-8 lg:right-8 lg:mt-0 lg:max-w-sm"
            >
              <Icon name="calendar" className="h-8 w-8 text-brick" />
              <span>
                <span className="block font-display text-2xl font-extrabold leading-tight text-brick">{countdown(next.start, today)}</span>
                <span className="block font-semibold leading-snug text-navy underline-offset-4 group-hover:underline">{next.title}</span>
                <span className="block text-muted">{longDate(next.start)}</span>
              </span>
            </Link>
          )}
        </div>
      </section>

      <VacancyFeature />

      <section aria-label="Resources" className="border-b border-line bg-white">
        <ul className="wrap grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-y-0">
          {c.sections.map((s) => (
            <li key={s.href} className="group/item">
              <Link href={s.href} className="group flex h-full items-center gap-4 py-5 lg:flex-col lg:items-start lg:gap-2 lg:px-5 lg:py-7 lg:group-first/item:pl-0">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-brick text-brick transition-colors duration-300 group-hover:bg-brick group-hover:text-white">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold leading-tight text-navy underline-offset-4 group-hover:underline">{s.title}</span>
                  <span lang="hi" className="block font-semibold text-muted">{s.titleHi}</span>
                  <span className="block">{s.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap py-14">
        <SectionHeading title={c.examsTitle} titleHi={c.examsTitleHi} link={{ label: "See all exams", href: "/exams" }} />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {exams.map((e) => <ExamCard key={e.slug} exam={e} />)}
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap py-14">
          <SectionHeading title={c.papersTitle} titleHi={c.papersTitleHi} link={{ label: "Browse all papers", href: "/question-papers" }} />
          {c.papersNote && <p className="mb-4">{papers.some((p) => p.sample) && <SampleTag />} {c.papersNote}</p>}
          <div className="reveal overflow-x-auto rounded-lg border border-line bg-white shadow-[0_18px_40px_-28px_rgb(15_41_71/0.5)]">
            <table className="w-full text-left">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-3 py-3 font-semibold sm:px-5">Exam</th>
                  {paperYears.map((y) => <th key={y} scope="col" className="px-2 py-3 font-semibold sm:px-5">{y}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {exams.map((e) => (
                  <tr key={e.slug} className="transition-colors hover:bg-[#fdf8ea]">
                    <th scope="row" className="px-3 py-1 font-semibold sm:px-5">
                      <Link href={`/exams/${e.slug}`} className="text-navy underline-offset-4 hover:underline">{e.short}</Link>
                    </th>
                    {paperYears.map((y) => {
                      const paper = papers.find((p) => p.exam.slug === e.slug && p.year === y);
                      return (
                        <td key={y} className="px-2 py-1 sm:px-5">
                          {paper ? (
                            <a href={paper.file} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brick underline-offset-4 hover:underline" aria-label={`${e.short} ${y}${paper.sample ? " sample" : ""} paper, PDF, opens in a new tab`}>
                              <Icon name="paper" /> PDF
                            </a>
                          ) : <span className="text-muted">Not added</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="wrap">
          <SectionHeading title={c.bookletsTitle} titleHi={c.bookletsTitleHi} link={{ label: "See all booklets", href: "/booklets" }} />
          <p className="mb-7 max-w-2xl text-lg">{c.bookletsNote} {booklets.some((b) => b.sample) && <SampleTag />}</p>
          {/* Two shelves of four, or one shelf of eight on wide screens. */}
          <ul className="grid grid-cols-2 gap-y-9 min-[480px]:grid-cols-4 xl:grid-cols-8">
            {booklets.slice(0, 8).map((b) => (
              <li key={b.id} className="reveal border-b-[10px] border-[#c9b79a] shadow-[0_14px_14px_-12px_rgb(15_41_71/0.5)]">
                <a href={b.file} target="_blank" rel="noopener" className="group block px-3 xl:px-2.5" aria-label={`${b.title},${b.sample ? " sample" : ""} booklet, PDF, opens in a new tab`}>
                  <BookletCover booklet={b} className="w-full" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-12 pb-14 lg:grid-cols-2">
        <div>
          <SectionHeading title={c.datesTitle} titleHi={c.datesTitleHi} link={{ label: "All events", href: "/events" }} />
          <DateList items={upcoming} />
        </div>
        <div>
          <SectionHeading title={c.noticesTitle} titleHi={c.noticesTitleHi} link={{ label: "All notices", href: "/notices" }} />
          <NoticeList items={notices.slice(0, 4)} brief />
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap grid gap-9 py-14 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading title={c.questionsTitle} titleHi={c.questionsTitleHi} link={{ label: "All questions", href: "/faq" }} />
            <div className="space-y-3">{questions.map((item) => <FaqEntry key={item.id} item={item} />)}</div>
          </div>
          <div className="order-first lg:order-none">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border-b-4 border-gold shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] lg:sticky lg:top-36">
              <Image src={c.questionsImage} alt={c.questionsImageAlt} fill quality={90} sizes="(max-width: 1023px) 100vw, 600px" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <Guidelines />
    </>
  );
}
