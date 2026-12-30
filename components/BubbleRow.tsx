import type { CSSProperties } from "react";

/** Decorative answer-sheet bubbles. Each page fills in its own pattern, taken from its title. */
export default function BubbleRow({ seed, fill = "#163a63" }: { seed: string; fill?: string }) {
  const rows = 4;
  const marks = Array.from({ length: rows }, (_, i) => (seed.charCodeAt(i % seed.length) * (i + 3)) % 5);
  return (
    <svg viewBox="0 0 230 176" aria-hidden="true" className="hidden w-56 shrink-0 md:block">
      {marks.map((marked, row) =>
        Array.from({ length: 5 }, (_, col) => (
          <g key={`${row}-${col}`} transform={`translate(${24 + col * 45} ${22 + row * 44})`}>
            <circle r="15" fill="#fff" stroke="#9dbdd6" strokeWidth="2" />
            {col === marked && <circle r="15" fill={fill} className="mark" style={{ "--delay": `${200 + row * 140}ms` } as CSSProperties} />}
          </g>
        )),
      )}
    </svg>
  );
}
