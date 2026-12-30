"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

export interface Announcement { text: string; href: string }
const SECONDS = 6;
const button = "grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-navy-deep/10";

/** One message at a time. They take turns, and stop while someone points at them or has pressed pause. */
export default function Announcements({ items }: { items: Announcement[] }) {
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const many = items.length > 1;
  const current = turn % items.length;

  useEffect(() => {
    if (!many || paused || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTurn((t) => t + 1), SECONDS * 1000);
    return () => clearInterval(timer);
  }, [many, paused, held, turn]);

  return (
    <section
      aria-label="Announcements"
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
      className="bg-linear-to-r from-[#e3b03c] via-[#f6da8a] to-[#e3b03c] text-navy-deep"
    >
      <div className="wrap flex min-h-11 items-center gap-3 py-1.5">
        <Icon name="megaphone" className="h-6 w-6 shrink-0" />
        {/* All messages lie on top of each other, so the bar keeps its height when they change. */}
        <ul className="grid min-w-0 flex-1 items-center">
          {items.map((item, i) => (
            <li key={`${i}${item.text}`} className={`col-start-1 row-start-1 transition duration-300 ${i === current ? "" : "invisible translate-y-1 opacity-0"}`}><Message {...item} /></li>
          ))}
        </ul>
        {many && (
          <div className="flex shrink-0">
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play announcements" : "Pause announcements"} className={button}><Icon name={paused ? "play" : "pause"} /></button>
            <button type="button" onClick={() => setTurn(turn + 1)} aria-label="Next announcement" className={button}><Icon name="up" className="h-5 w-5 rotate-90" /></button>
          </div>
        )}
      </div>
    </section>
  );
}

function Message({ text, href }: Announcement) {
  const look = "block break-words font-semibold leading-snug";
  if (!href) return <p className={look}>{text}</p>;
  const link = `${look} underline decoration-navy-deep/40 underline-offset-4 hover:decoration-navy-deep`;
  return href.startsWith("/")
    ? <Link href={href} className={link}>{text}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{text}<span className="sr-only"> (opens in a new tab)</span></a>;
}
