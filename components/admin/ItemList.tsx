"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Icon, { type IconName } from "@/components/Icon";
import { setPublished } from "@/lib/admin/actions";
import { GuardLink, useUI } from "./AdminUI";
import Switch from "./Switch";
import { card, iconButton, NO_CONNECTION, primary, quiet, tile } from "./ui";

interface Item { id: string; name: string; details: string; exam: string; published: boolean; view?: string; photo?: string }
interface Props { collection: string; singular: string; icon: IconName; items: Item[]; exams: { value: string; label: string }[] }
const STEP = 50;

export default function ItemList({ collection, singular, icon, items, exams }: Props) {
  const { notify } = useUI();
  const [query, setQuery] = useState("");
  const [exam, setExam] = useState("");
  const [limit, setLimit] = useState(STEP);
  const [busy, start] = useTransition();

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = items.filter((i) => (!exam || i.exam === exam) && words.every((w) => `${i.name} ${i.details}`.toLowerCase().includes(w)));

  const toggle = (item: Item, on: boolean) => start(async () => {
    const answer = await setPublished(collection, item.id, on).catch(() => NO_CONNECTION);
    notify(answer.ok ? `“${item.name}” is now ${on ? "shown on" : "hidden from"} the website.` : answer.message!, !answer.ok);
  });

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1"><span className="sr-only">Search this list</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brick" />
          <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(STEP); }} placeholder="Search this list" className="field has-icon" />
        </label>
        {exams.length > 0 && (
          <label className="sm:w-60"><span className="sr-only">Exam</span>
            <select value={exam} onChange={(e) => { setExam(e.target.value); setLimit(STEP); }} className="field"><option value="">All exams</option>{exams.map((e) => <option key={e.value} value={e.value}>{e.label}</option>)}</select>
          </label>
        )}
      </div>
      <p className="my-3 px-1 text-muted" aria-live="polite">{found.length} {found.length === items.length ? "in total" : `of ${items.length}`}</p>

      {found.length > 0 ? (
        <ul className="space-y-2.5">
          {found.slice(0, limit).map((i, n) => (
            <li key={i.id} style={{ "--i": Math.min(n, 10) } as React.CSSProperties} className="appear flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl bg-white p-3 ring-1 ring-inset ring-line transition-shadow hover:ring-gold sm:flex-nowrap sm:pr-4">
              {i.photo
                ? <Image src={i.photo} alt="" width={128} height={85} className={`h-14 w-21 shrink-0 rounded-xl object-cover ${i.published ? "" : "opacity-50 grayscale"}`} />
                : <span className={`${tile} h-12 w-12 max-sm:hidden ${i.published ? "" : "!bg-[#e9edf1] !text-muted"}`}><Icon name={icon} className="h-6 w-6" /></span>}
              <div className="min-w-0 flex-1 basis-44">
                <GuardLink href={`/admin/${collection}/${i.id}`} className="break-words text-lg font-semibold leading-snug text-navy underline-offset-4 hover:underline">{i.name}</GuardLink>
                <p className="break-words leading-snug text-muted">{i.details}</p>
              </div>
              <div className="flex items-center gap-1 max-sm:w-full max-sm:justify-end">
                <Switch checked={i.published} disabled={busy} onChange={(on) => toggle(i, on)} label={`Show “${i.name}” on the website`} text={i.published ? "Shown" : "Hidden"} />
                {i.view && <a href={i.view} target="_blank" rel="noopener" aria-label={`Open “${i.name}” on the website`} title="Open on the website" className={iconButton}><Icon name="eye" /></a>}
                <GuardLink href={`/admin/${collection}/${i.id}`} aria-label={`Edit “${i.name}”`} title="Edit" className={iconButton}><Icon name="edit" /></GuardLink>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className={`${card} grid justify-items-center gap-4 px-6 py-12 text-center`}>
          <span className={`${tile} h-14 w-14`}><Icon name={items.length ? "search" : icon} className="h-7 w-7" /></span>
          <p className="text-lg font-semibold">{items.length === 0 ? `There is no ${singular} yet.` : "Nothing matches your search."}</p>
          {items.length === 0
            ? <GuardLink href={`/admin/${collection}/new`} className={primary}><Icon name="plus" /> Add {singular}</GuardLink>
            : <button type="button" onClick={() => { setQuery(""); setExam(""); }} className={quiet}>Clear search</button>}
        </div>
      )}
      {found.length > limit && <button type="button" onClick={() => setLimit(limit + STEP)} className={`${quiet} mt-4`}>Show more</button>}
    </>
  );
}
