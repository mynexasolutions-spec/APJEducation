"use client";

import { useEffect, useRef, useState } from "react";
import Dialog from "./Dialog";
import { quiet, segment, segments } from "./ui";

const WIDTHS = { Computer: 1280, Phone: 390 };
type Device = keyof typeof WIDTHS;

/** The real page inside the dashboard, scrolled to the first of `words` it contains. */
export default function Preview({ title, path, words, unsaved, onClose }: { title: string; path: string; words: string[]; unsaved: boolean; onClose: () => void }) {
  const [device, setDevice] = useState<Device>(() => (window.innerWidth < 640 ? "Phone" : "Computer"));
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    watch.observe(area.current!);
    return () => watch.disconnect();
  }, []);

  function onLoad(frame: HTMLIFrameElement) {
    const page = frame.contentDocument;
    if (!page || path.includes("#")) return;
    const parts = [...page.querySelectorAll<HTMLElement>("main :is(h1,h2,h3,h4,p,span,li,label,img), :is(header,footer) :is(p,span,a,li)")].filter((e) => e.getClientRects().length);
    const has = (e: HTMLElement, word: string) => (e.tagName === "IMG" ? (e as HTMLImageElement).alt : (e.textContent ?? "").trim()).startsWith(word);
    const found = words.map((w) => parts.find((e) => has(e, w))).find(Boolean);
    if (!found) return;
    page.documentElement.style.scrollBehavior = "auto";
    found.scrollIntoView({ block: "center" });
    found.animate([{ outline: "5px solid #d9a62e", outlineOffset: "6px" }, { outline: "5px solid transparent", outlineOffset: "6px" }], { duration: 2800, easing: "ease-in" });
  }

  const width = WIDTHS[device];
  const scale = box ? Math.min(1, box.w / width) : 1;
  return (
    <Dialog side width="74rem" title={title} about={unsaved ? "Your latest changes show here after you save." : "This is how it looks on the website now."} onClose={onClose}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
        <div className={segments}>{(Object.keys(WIDTHS) as Device[]).map((d) => <button key={d} type="button" aria-pressed={d === device} onClick={() => setDevice(d)} className={segment}>{d}</button>)}</div>
        <a href={path} target="_blank" rel="noopener" className={quiet}>Open in a new tab</a>
      </div>
      <div ref={area} className="relative min-h-0 flex-1 overflow-hidden bg-[#dde8f1]">
        {box && (
          <iframe
            key={device} src={path} title={`Preview of ${title}`} onLoad={(e) => onLoad(e.currentTarget)} className="absolute top-0 border-0 bg-white"
            style={{ width, height: box.h / scale, left: Math.max(0, (box.w - width * scale) / 2), transform: `scale(${scale})`, transformOrigin: "0 0" }}
          />
        )}
      </div>
    </Dialog>
  );
}
