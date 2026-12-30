import Link from "next/link";
import type { FaqItem } from "@/lib/types";

/** One question that opens to show its answer in English and Hindi. */
export default function FaqEntry({ item, open = false }: { item: FaqItem; open?: boolean }) {
  return (
    <details open={open} className="faq group rounded-xl border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-navy/40 open:border-navy/40 open:shadow-[0_24px_48px_-34px_rgb(15_41_71/0.7)]">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-xl p-4 sm:px-6 [&::-webkit-details-marker]:hidden">
        {/* An answer-sheet bubble: it is filled in while the answer is open. */}
        <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-navy after:h-4 after:w-4 after:scale-0 after:rounded-full after:bg-navy after:transition-transform after:duration-300 group-open:after:scale-100" />
        <span className="flex-1">
          <span className="block font-display text-lg font-bold leading-snug text-navy sm:text-xl">{item.q}</span>
          <span lang="hi" className="block text-muted">{item.hi}</span>
        </span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 text-brick transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <div className="max-w-3xl space-y-2 px-4 pb-5 sm:pl-[4.25rem] sm:pr-6">
        <p className="text-lg">{item.a}</p>
        {item.aHi && <p lang="hi" className="text-muted">{item.aHi}</p>}
        {item.link && <p><Link href={item.link.href} className="textlink">{item.link.label}</Link></p>}
      </div>
    </details>
  );
}
