import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

/** An OMR answer sheet where the filled bubbles read 4, 0, 4. */
function AnswerSheet() {
  const marked = [4, 0, 4];
  return (
    <svg viewBox="0 0 330 178" role="img" aria-label="Answer sheet with the bubbles 4, 0 and 4 filled in" className="w-full max-w-xl">
      <rect x="1.500" y="1.500" width="327" height="175" rx="8" fill="#fff" stroke="#163a63" strokeWidth="3" />
      {marked.map((digit, row) => (
        <g key={row} transform={`translate(0 ${40 + row * 50})`}>
          <rect x="13" y="-7" width="8" height="14" fill="#14233c" />
          {Array.from({ length: 10 }, (_, n) => (
            <g key={n} transform={`translate(${46 + n * 29} 0)`}>
              <circle r="11.5" fill="#fff" stroke="#a83f1a" strokeWidth="1.5" />
              {n === digit && <circle r="11.5" fill="#a83f1a" className="mark" style={{ "--delay": `${300 + row * 250}ms` } as CSSProperties} />}
              <text textAnchor="middle" dy="4.500" fontSize="13" fontWeight="600" fill={n === digit ? "#fff" : "#a83f1a"}>{n}</text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="bg-mist">
      <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-navy sm:text-5xl">This page is out of syllabus</h1>
          <p lang="hi" className="mt-2 font-display text-2xl font-semibold text-brick">यह पेज नहीं मिला</p>
          <p className="mt-4 max-w-md text-lg">The link may be old or typed incorrectly. Go back to the home page, or look for your paper directly.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="btn-main">Go to home page</Link>
            <Link href="/question-papers" className="btn-quiet">Find question papers</Link>
          </div>
          <p className="mt-5"><Link href="/contact" className="textlink">Report a broken link</Link></p>
        </div>
        <AnswerSheet />
      </div>
    </div>
  );
}
