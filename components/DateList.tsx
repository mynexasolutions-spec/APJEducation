import Link from "next/link";
import type { ExamEvent } from "@/data/events";
import { examShort } from "@/data/exams";
import { dateParts } from "@/lib/dates";
import SampleTag from "./SampleTag";

export default function DateList({ items, wide = false }: { items: ExamEvent[]; wide?: boolean }) {
  if (items.length === 0) return <p>No upcoming dates right now. Please check again soon.</p>;
  return (
    <ul className={`grid gap-3 ${wide ? "lg:grid-cols-2 lg:gap-4" : ""}`}>
      {items.map((item) => {
        const { day, month, year } = dateParts(item.start);
        return (
          <li key={item.id} className="reveal flex overflow-clip rounded-xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_14px_30px_-18px_rgb(15_41_71/0.6)]">
            <time dateTime={item.start} className="flex w-20 shrink-0 flex-col items-center justify-center bg-navy py-3 text-center font-display leading-none text-white">
              <span className="text-3xl font-extrabold">{day}</span>
              <span className="mt-1 text-base font-semibold text-[#f3cf74]">{month} {year}</span>
            </time>
            <div className="min-w-0 px-4 py-3">
              <h3 className="text-lg font-bold leading-snug text-navy">{item.title}</h3>
              <p>{item.detail}</p>
              <p className="flex flex-wrap items-center gap-x-3">
                {item.exam && <Link href={`/exams/${item.exam}`} className="textlink">{examShort(item.exam)}</Link>}
                {item.sample && <SampleTag />}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
