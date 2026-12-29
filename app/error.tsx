"use client";

import { useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";

/** Shown inside the normal header and footer when a page fails to load. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <div className="bg-mist">
      <div className="wrap py-16 lg:py-28">
        <div className="max-w-2xl rounded-2xl border border-line border-t-4 border-t-gold bg-white p-7 shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] sm:p-12">
          <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl">This page did not load properly</h1>
          <p lang="hi" className="mt-2 font-display text-xl font-semibold text-brick">पेज ठीक से नहीं खुला</p>
          <p className="mt-4 text-lg">Check your internet connection and try again. If it keeps happening, tell us which page it was.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={() => retry()} className="btn-main cursor-pointer"><Icon name="retry" /> Try again</button>
            <Link href="/" className="btn-quiet">Go to home page</Link>
          </div>
          <p className="mt-5"><Link href="/contact" className="textlink">Contact us</Link></p>
        </div>
      </div>
    </div>
  );
}
