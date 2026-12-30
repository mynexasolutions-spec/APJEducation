import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import DateList from "@/components/DateList";
import FormList from "@/components/FormList";
import Icon from "@/components/Icon";
import NoticeList from "@/components/NoticeList";
import PageBanner from "@/components/PageBanner";
import { BookletRow, PaperRow } from "@/components/ResourceRow";
import SectionHeading from "@/components/SectionHeading";
import { getBooklets, getContent, getEvents, getExams, getForms, getNotices, getPapers } from "@/lib/content";
import { todayIST } from "@/lib/dates";

export const revalidate = 3600;
export const generateStaticParams = async () => (await getExams()).map((e) => ({ slug: e.slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => { const { slug } = await params; return (await getExams()).find((e) => e.slug === slug); };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const exam = await find(props);
  return exam ? { title: exam.short, description: `${exam.name}: pattern, free papers, booklets, form link and dates.` } : {};
}

export default async function ExamPage(props: Props) {
  const exam = await find(props);
  if (!exam) notFound();

  const today = todayIST();
  const mine = (row: { exam: { slug: string } | null }) => row.exam?.slug === exam.slug;
  const [text, papers, booklets, forms, dates, examNotices] = await Promise.all([
    getContent("exams"),
    getPapers().then((list) => list.filter(mine)),
    getBooklets().then((list) => list.filter(mine)),
    getForms().then((list) => list.filter(mine)),
    getEvents().then((list) => list.filter((e) => mine(e) && e.kind === "exam" && (e.end ?? e.start) >= today)),
    getNotices().then((list) => list.filter(mine)),
  ]);

  const jumps = [["Papers", "papers"]];
  if (booklets.length > 0) jumps.push(["Booklets", "booklets"]);
  if (forms.length > 0) jumps.push(["Application form", "form"]);
  if (dates.length > 0) jumps.push(["Dates", "dates"]);
  if (examNotices.length > 0) jumps.push(["Notices", "notices"]);

  return (
    <>
      <PageBanner title={exam.short} titleHi={exam.nameHi} intro={exam.about} parent={{ label: "Exams", href: "/exams" }} />

      <div className="wrap grid gap-10 pb-14 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <section className="lg:pt-12">
          <nav aria-label="On this page" className="mb-9">
            <ul className="flex flex-wrap gap-2.5">
              {jumps.map(([label, id]) => (
                <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center rounded-full border border-navy/30 px-5 font-semibold text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white">{label}</a></li>
              ))}
            </ul>
          </nav>
          <SectionHeading title="Exam pattern" titleHi="परीक्षा पैटर्न" />
          <dl className="space-y-3">
            {exam.stages.map((s) => (
              <div key={s.name} className="grid gap-x-6 rounded-xl border border-line bg-white px-5 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="font-display text-lg font-bold leading-snug text-navy">{s.name}</dt>
                <dd>{s.detail}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-8 text-xl font-bold text-navy">Subjects</h3>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {exam.subjects.map((s) => <li key={s} className="rounded-md bg-mist px-3 py-1.5 font-semibold text-navy">{s}</li>)}
          </ul>
          <p className="mt-7 text-muted">{text.patternNote}</p>
        </section>

        <aside className="enter relative order-first -mt-3 self-start overflow-clip rounded-2xl bg-navy-deep text-white shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] sm:-mt-6 lg:order-none">
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image src={exam.image} alt={exam.imageAlt} fill quality={90} sizes="(max-width: 1023px) 100vw, 500px" className="object-cover" priority />
          </div>
          <div className="border-t-4 border-gold p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#f3cf74]">Who can apply</h2>
            <p className="mt-1.5">{exam.eligibility}</p>
            <h2 className="mt-5 text-xl font-bold text-[#f3cf74]">Conducted by</h2>
            <p className="mt-1.5">{exam.body}</p>
            <a href={exam.officialUrl} target="_blank" rel="noopener noreferrer" className="btn-quiet mt-6">
              Official website <Icon name="external" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </aside>
      </div>

      <div className="bg-mist">
        <section id="papers" className="wrap py-12">
          <SectionHeading title="Question papers" titleHi="प्रश्न पत्र" />
          {papers.length > 0
            ? <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{papers.map((p) => <PaperRow key={p.id} paper={p} />)}</ul>
            : <p>No papers have been added for this exam yet.</p>}
          <p className="mt-6">
            Looking for official papers?{" "}
            <a href={exam.officialPapersUrl} target="_blank" rel="noopener noreferrer" className="textlink">Check the official website</a>
          </p>
        </section>
      </div>

      {booklets.length > 0 && <section id="booklets" className="wrap pt-12">
        <SectionHeading title="Booklets" titleHi="पुस्तिकाएँ" />
        <ul className="grid gap-4 md:grid-cols-2">{booklets.map((b) => <BookletRow key={b.id} booklet={b} />)}</ul>
      </section>}

      {forms.length > 0 && <section id="form" className="wrap pt-12">
        <SectionHeading title="Application form" titleHi="आवेदन पत्र" />
        <FormList forms={forms} today={today} />
      </section>}

      {(dates.length > 0 || examNotices.length > 0) && (
        <div className="wrap grid gap-12 pt-12 lg:grid-cols-2">
          {dates.length > 0 && <section id="dates"><SectionHeading title="Dates" titleHi="तिथियाँ" /><DateList items={dates} /></section>}
          {examNotices.length > 0 && <section id="notices"><SectionHeading title="Notices" titleHi="सूचनाएँ" /><NoticeList items={examNotices} /></section>}
        </div>
      )}
      <div className="pb-14" />
    </>
  );
}
