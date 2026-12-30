import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import NoticeList from "@/components/NoticeList";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import { getExams, getNotices } from "@/lib/content";
import { longDate } from "@/lib/dates";

export const revalidate = 3600;
export const generateStaticParams = async () => (await getNotices()).map((n) => ({ id: n.slug }));

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => { const { id } = await params; return (await getNotices()).find((n) => n.slug === id); };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const notice = await find(props);
  return notice ? { title: notice.title, description: notice.body } : {};
}

export default async function NoticePage(props: Props) {
  const notice = await find(props);
  if (!notice) notFound();
  const exam = (await getExams()).find((e) => e.slug === notice.exam?.slug);
  const others = (await getNotices()).filter((n) => n.slug !== notice.slug).slice(0, 3);

  return (
    <>
      <PageBanner title={notice.title} titleHi={notice.titleHi} intro={`Posted on ${longDate(notice.date)}`} parent={{ label: "Notices", href: "/notices" }} />
      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
      <article className={`enter grid overflow-clip rounded-2xl border border-line bg-white shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] ${exam ? "md:grid-cols-[1.2fr_1fr]" : ""}`}>
        <div className="flex flex-col justify-center p-6 sm:p-10">
        <p className="max-w-2xl whitespace-pre-line text-xl leading-relaxed">{notice.body}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {notice.link && (
            <a href={notice.link.url} target="_blank" rel="noopener noreferrer" className="btn-main">
              {notice.link.label} <Icon name="external" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {exam && <Link href={`/exams/${exam.slug}`} className="btn-quiet">Papers and dates for {exam.short}</Link>}
        </div>
        </div>
        {exam && (
          <div className="relative order-first aspect-[3/2] overflow-hidden border-gold max-md:border-b-4 md:order-none md:border-l-4">
            <Image src={exam.image} alt={exam.imageAlt} fill priority quality={90} sizes="(max-width: 767px) 100vw, 560px" className="object-cover" />
          </div>
        )}
      </article>
      </div>
      {others.length > 0 && <section className="wrap pb-14">
        <SectionHeading title="Other notices" titleHi="अन्य सूचनाएँ" link={{ label: "All notices", href: "/notices" }} />
        <NoticeList items={others} brief />
      </section>}
    </>
  );
}
