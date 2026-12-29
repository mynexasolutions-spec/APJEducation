import Image from "next/image";
import Link from "next/link";
import type { Exam } from "@/data/exams";

/** The photo is shown whole, in its own 3:2 shape, with the name below it. */
export default function ExamCard({ exam }: { exam: Exam }) {
  return (
    <Link href={`/exams/${exam.slug}`} className="reveal group flex flex-col overflow-hidden rounded-xl bg-navy-deep text-white shadow-[0_18px_40px_-28px_rgb(15_41_71/0.8)]">
      <span className="relative block aspect-[3/2] overflow-hidden">
        <Image
          src={exam.image}
          alt=""
          fill
          quality={90}
          sizes="(max-width: 1023px) 50vw, 320px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </span>
      <span className="block p-3.5 sm:p-5">
        <span className="block font-display text-xl font-extrabold leading-tight sm:text-2xl">{exam.short}</span>
        <span className="block leading-snug text-[#dbe7f2]">{exam.field}</span>
        <span className="mt-2.5 block h-[3px] w-8 origin-left rounded-full bg-gold transition-transform duration-300 group-hover:scale-x-[2.5]" />
      </span>
    </Link>
  );
}
