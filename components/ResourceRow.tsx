import type { BookletResource, PaperResource } from "@/data/resources";
import { exams, examShort } from "@/data/exams";
import BookletCover from "./BookletCover";
import FileActions from "./FileActions";
import SampleTag from "./SampleTag";

const pages = (n: number) => `${n} ${n === 1 ? "page" : "pages"}`;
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

export function PaperRow({ paper }: { paper: PaperResource }) {
  const title = `${examShort(paper.exam)} ${paper.year}`;
  return (
    <li>
      <div className={card}>
        <div className="mb-5 flex flex-1 gap-4">
          <SheetThumb seed={exams.findIndex((e) => e.slug === paper.exam) + paper.year} />
          <div className="min-w-0">
            <h3 className="text-xl font-bold leading-tight text-navy">{title}</h3>
            <p className="mt-0.5 leading-snug">{paper.paper}</p>
            <p className="mt-1.5 leading-snug text-muted">{paper.questions} questions, {pages(paper.pages)}, {paper.sizeKb}&nbsp;KB <SampleTag /></p>
          </div>
        </div>
        <FileActions file={paper.file} title={`${title} sample paper`} />
      </div>
    </li>
  );
}

export function BookletRow({ booklet }: { booklet: BookletResource }) {
  return (
    <li>
      <div className={`${card} group`}>
        <div className="mb-5 flex flex-1 gap-5">
          <BookletCover booklet={booklet} className="w-28 self-start sm:w-32" />
          <div className="min-w-0">
            <h3 className="text-xl font-bold leading-tight text-navy">{booklet.title}</h3>
            <p className="mt-1.5 leading-snug">{booklet.summary}</p>
            <p className="mt-1.5 leading-snug text-muted">{examShort(booklet.exam)}, {pages(booklet.pages)}, {booklet.sizeKb}&nbsp;KB <SampleTag /></p>
          </div>
        </div>
        <FileActions file={booklet.file} title={booklet.title} />
      </div>
    </li>
  );
}
