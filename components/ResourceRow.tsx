import type { Booklet, Paper } from "@/lib/types";
import BookletCover from "./BookletCover";
import FileActions from "./FileActions";
import SampleTag from "./SampleTag";

const count = (n: number | null, word: string) => (n ? `${n} ${word}${n === 1 ? "" : "s"}` : "");
const size = (kb: number | null) => (!kb ? "" : kb < 1024 ? `${kb}\u00a0KB` : `${(kb / 1024).toFixed(1)}\u00a0MB`);
const facts = (...parts: string[]) => parts.filter(Boolean).join(", ");
const card = "flex h-full flex-col rounded-xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-navy/40 hover:shadow-[0_24px_48px_-32px_rgb(15_41_71/0.7)]";

/** A tiny answer sheet. The filled bubbles change with the exam and year. */
function SheetThumb({ seed }: { seed: number }) {
  return (
    <svg viewBox="0 0 48 62" aria-hidden="true" className="h-[4.25rem] w-auto shrink-0">
      <path d="M2 2h32l12 12v46H2z" fill="#eef5fa" stroke="#163a63" strokeWidth="2" strokeLinejoin="round" />
      <path d="M34 2v12h12" fill="#fff" stroke="#163a63" strokeWidth="2" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <circle key={`${row}${col}`} cx={10 + col * 9.3} cy={23 + row * 9.5} r="3" fill={col === (seed * (row + 2) + row) % 4 ? "#a83f1a" : "#fff"} stroke="#a83f1a" strokeWidth="1" />
        )),
      )}
    </svg>
  );
}

export function PaperRow({ paper }: { paper: Paper }) {
  const title = `${paper.exam.short} ${paper.year}`;
  return (
    <li>
      <div className={card}>
        <div className="mb-5 flex flex-1 gap-4">
          <SheetThumb seed={paper.exam.index + paper.year} />
          <div className="min-w-0">
            <h3 className="text-xl font-bold leading-tight text-navy">{title}</h3>
            <p className="mt-0.5 leading-snug">{paper.paper}</p>
            <p className="mt-1.5 leading-snug text-muted">{facts(count(paper.questions, "question"), count(paper.pages, "page"), size(paper.sizeKb))} {paper.sample && <SampleTag />}</p>
          </div>
        </div>
        <FileActions file={paper.file} title={`${title} ${paper.sample ? "sample paper" : paper.paper}`} />
      </div>
    </li>
  );
}

export function BookletRow({ booklet }: { booklet: Booklet }) {
  return (
    <li>
      <div className={`${card} group`}>
        <div className="mb-5 flex flex-1 gap-5">
          <BookletCover booklet={booklet} className="w-28 self-start sm:w-32" />
          <div className="min-w-0">
            <h3 className="text-xl font-bold leading-tight text-navy">{booklet.title}</h3>
            <p className="mt-1.5 leading-snug">{booklet.summary}</p>
            <p className="mt-1.5 leading-snug text-muted">{facts(booklet.exam.short, count(booklet.pages, "page"), size(booklet.sizeKb))} {booklet.sample && <SampleTag />}</p>
          </div>
        </div>
        <FileActions file={booklet.file} title={booklet.title} />
      </div>
    </li>
  );
}
