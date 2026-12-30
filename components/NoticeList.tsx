import Link from "next/link";
import { longDate } from "@/lib/dates";
import type { Notice } from "@/lib/types";
import Icon from "./Icon";

/** Notices as simple rows when `brief`, otherwise as cards with the full text. */
export default function NoticeList({ items, brief = false, wide = false }: { items: Notice[]; brief?: boolean; wide?: boolean }) {
  return (
    <ul className={brief ? "-mt-2 divide-y divide-line border-b border-line" : `grid gap-4 ${wide ? "md:grid-cols-2" : ""}`}>
      {items.map((n) => (
        <li key={n.slug} className={brief ? "reveal py-4" : "reveal flex flex-col items-start rounded-xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-navy/40 hover:shadow-[0_24px_48px_-32px_rgb(15_41_71/0.7)] sm:p-6"}>
          <time dateTime={n.date} className="flex items-center gap-2 text-muted">
            {!brief && <Icon name="bell" className="h-5 w-5 text-brick" />}{longDate(n.date)}
          </time>
          <h3 className={`font-bold leading-snug text-navy ${brief ? "text-lg" : "mt-1.5 text-xl"}`}><Link href={`/notices/${n.slug}`} className="underline-offset-4 hover:underline">{n.title}</Link></h3>
          <p lang="hi" className="text-muted">{n.titleHi}</p>
          {!brief && <p className="mb-2 mt-2 max-w-3xl flex-1">{n.body}</p>}
          {n.link && (
            <a href={n.link.url} target="_blank" rel="noopener noreferrer" className="textlink mt-1 inline-flex items-center gap-1.5">
              {n.link.label} <Icon name="external" className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
