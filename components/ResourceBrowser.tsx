"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { exams } from "@/data/exams";
import { booklets, papers, paperYears } from "@/data/resources";
import { BookletRow, PaperRow } from "./ResourceRow";

type Kind = "papers" | "booklets";

/** The full, unfiltered list. Shown while the page starts up, so nothing jumps when the filters become active. */
export const AllResources = ({ kind }: { kind: Kind }) => <Browser kind={kind} start={{ exam: "", year: "", q: "" }} />;

/** Filterable list of papers or booklets. Starts from ?exam=, ?year= and ?q= in the address. */
export default function ResourceBrowser({ kind }: { kind: Kind }) {
  const params = useSearchParams();
  // The key resets the filters when a link or the home page search changes the address.
  return <Browser key={params.toString()} kind={kind} start={{ exam: params.get("exam") ?? "", year: params.get("year") ?? "", q: params.get("q") ?? "" }} />;
}

function Browser({ kind, start }: { kind: Kind; start: { exam: string; year: string; q: string } }) {
  const [exam, setExam] = useState(exams.some((e) => e.slug === start.exam) ? start.exam : "");
  const [year, setYear] = useState(paperYears.includes(Number(start.year)) ? start.year : "");
  const [query, setQuery] = useState(start.q.slice(0, 80));

  // Keeps the filters in the address, so Back, reload and a shared link show the same list.
  // Passing the current history state on tells the Next.js router to leave the page as it is.
  const update = (next: { exam?: string; year?: string; q?: string }) => {
    const all = { exam, year, q: query, ...next };
    setExam(all.exam);
    setYear(all.year);
    setQuery(all.q);
    const search = new URLSearchParams(Object.entries(all).filter(([, value]) => value)).toString();
    window.history.replaceState(window.history.state, "", search ? `?${search}` : window.location.pathname);
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (slug: string, text: string) => {
    if (exam && slug !== exam) return false;
    const e = exams.find((x) => x.slug === slug);
    const haystack = `${text} ${e?.short} ${e?.name} ${e?.nameHi} ${e?.field}`.toLowerCase();
    return words.every((w) => haystack.includes(w));
  };

  const paperList = kind === "papers" ? papers.filter((p) => (!year || p.year === Number(year)) && matches(p.exam, `${p.year} ${p.paper}`)) : [];
  const bookletList = kind === "booklets" ? booklets.filter((b) => matches(b.exam, `${b.title} ${b.subject} ${b.summary}`)) : [];
  const count = paperList.length + bookletList.length;
  const shownYears = paperYears.filter((y) => paperList.some((p) => p.year === y));
  const clear = () => update({ exam: "", year: "", q: "" });

  return (
    <div>
      <div role="search" className={`enter grid gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] sm:p-7 ${kind === "papers" ? "md:grid-cols-[1fr_1fr_1.4fr]" : "md:grid-cols-2"}`}>
        <label className="font-semibold">
          Exam
          <select value={exam} onChange={(e) => update({ exam: e.target.value })} className="field mt-1 font-normal">
            <option value="">All exams</option>
            {exams.map((e) => <option key={e.slug} value={e.slug}>{e.short}</option>)}
          </select>
        </label>
        {kind === "papers" && (
          <label className="font-semibold">
            Year
            <select value={year} onChange={(e) => update({ year: e.target.value })} className="field mt-1 font-normal">
              <option value="">All years</option>
              {paperYears.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
        )}
        <label className="font-semibold">
          Search
          <input type="search" value={query} maxLength={80} onChange={(e) => update({ q: e.target.value })} placeholder={kind === "papers" ? "For example: JEE 2025" : "For example: polity"} className="field mt-1 font-normal" />
        </label>
      </div>

      <div className="mt-7 flex min-h-11 flex-wrap items-center gap-x-4">
        <p aria-live="polite" className="text-lg font-semibold">
          {count} {kind === "papers" ? (count === 1 ? "paper" : "papers") : count === 1 ? "booklet" : "booklets"} found
        </p>
        {count > 0 && (exam || year || query) && <button type="button" onClick={clear} className="textlink min-h-11 cursor-pointer">Clear filters</button>}
      </div>

      {shownYears.map((y) => (
        <section key={y} className="mt-3 pb-7">
          <h2 className="border-b-2 border-gold pb-1 text-3xl font-extrabold text-navy">{y}</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {paperList.filter((p) => p.year === y).map((p) => <PaperRow key={p.file} paper={p} />)}
          </ul>
        </section>
      ))}
      {bookletList.length > 0 && (
        <section aria-label="Booklets">
          <h2 className="sr-only">Booklets</h2>
          <ul className="mt-3 grid gap-4 md:grid-cols-2">
            {bookletList.map((b) => <BookletRow key={b.slug} booklet={b} />)}
          </ul>
        </section>
      )}
      {count === 0 && (
        <div className="mt-4 rounded-xl border border-line bg-mist p-6 sm:p-8">
          <p className="font-semibold">Nothing matches these filters.</p>
          <p className="mb-4">Try another year or a shorter search.</p>
          <button type="button" onClick={clear} className="btn-quiet">Clear filters</button>
        </div>
      )}
    </div>
  );
}
