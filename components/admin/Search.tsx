"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { searchIndex, type Found } from "@/lib/admin/actions";
import { GuardLink } from "./AdminUI";
import Dialog from "./Dialog";

const popular = ["Phone", "Logo", "Main photo", "NEET", "Preview mode", "Menu", "Password"];

/** The words around the match, so it is clear which text was found. */
function around(text: string, word: string) {
  const at = text.toLowerCase().indexOf(word);
  const from = Math.max(0, at - 35);
  return `${from ? "…" : ""}${text.slice(from, from + 130)}`;
}

export default function Search({ onClose }: { onClose: () => void }) {
  const [index, setIndex] = useState<Found[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => { searchIndex().then(setIndex, () => setFailed(true)); }, []);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const score = (f: Found) => {
    const title = f.title.toLowerCase(), all = `${title} ${f.where} ${f.text}`.toLowerCase();
    if (!words.every((w) => all.includes(w))) return 0;
    return title.startsWith(words[0]) ? 3 : words.every((w) => title.includes(w)) ? 2 : 1;
  };
  const found = words.length && index ? index.map((f) => ({ f, s: score(f) })).filter((x) => x.s).sort((a, b) => b.s - a.s).slice(0, 25).map((x) => x.f) : [];

  return (
    <Dialog title="What do you want to change?" about="Search by name, or by words you see on the website." onClose={onClose}>
      <div className="sticky top-0 z-10 bg-[#f8fbfd] p-4 sm:px-6">
        <label className="relative block">
          <span className="sr-only">Search the dashboard</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brick" />
          <input data-start="" type="search" value={query} maxLength={80} onChange={(e) => setQuery(e.target.value)} placeholder="Phone, logo, NEET 2025" className="field has-icon min-h-13 text-lg" />
        </label>
      </div>
      <div className="min-h-64 px-4 pb-6 sm:px-6">
        {!words.length && (
          <div className="flex flex-wrap gap-2">
            {popular.map((p) => <button key={p} type="button" onClick={() => setQuery(p)} className="min-h-11 rounded-full bg-white px-4 font-semibold text-navy ring-1 ring-inset ring-line transition hover:ring-navy">{p}</button>)}
          </div>
        )}
        <p role="status" className="text-muted">{failed ? "The search did not load. Close this window and try again." : !words.length ? "" : !index ? "Searching…" : !found.length ? "Nothing found. Try a shorter word." : ""}</p>
        <ul className="space-y-2">
          {found.map((f, i) => (
            <li key={`${f.href}${i}`}>
              <GuardLink href={f.href} onLeave={onClose} className="block rounded-2xl bg-white px-4 py-3 ring-1 ring-inset ring-line transition hover:ring-navy">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4"><strong className="font-semibold text-navy">{f.title}</strong><span className="text-brick">{f.where}</span></span>
                {f.text && <span className="block truncate text-muted">{around(f.text, words[0])}</span>}
              </GuardLink>
            </li>
          ))}
        </ul>
      </div>
    </Dialog>
  );
}
