import type { Booklet } from "@/lib/types";

const covers = ["bg-navy", "bg-brick", "bg-[#23607f]"];

/** A booklet drawn as a small book. It lifts when the surrounding `group` is hovered. */
export default function BookletCover({ booklet, className = "" }: { booklet: Booklet; className?: string }) {
  const cover = covers[booklet.exam.index % covers.length];
  return (
    <span aria-hidden="true" className={`relative flex aspect-[3/4] shrink-0 flex-col justify-between rounded-l-sm rounded-r-lg py-3 pl-[1.125rem] pr-1.5 text-white shadow-[0_16px_24px_-14px_rgb(15_41_71/0.8)] transition-transform duration-300 group-hover:-translate-y-1 ${cover} ${className}`}>
      <span className="absolute inset-y-0 left-0 w-2.5 rounded-l-sm bg-black/25" />
      <span className="font-display text-sm font-bold leading-tight sm:text-base">{booklet.subject}</span>
      <span className="border-t-2 border-gold pt-1.5 text-sm font-semibold leading-tight">{booklet.exam.short}</span>
    </span>
  );
}
