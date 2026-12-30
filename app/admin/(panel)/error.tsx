"use client";

import { useEffect } from "react";
import { card, primary, tile } from "@/components/admin/ui";
import Icon from "@/components/Icon";

export default function PanelError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className={`${card} grid justify-items-center px-6 py-14 text-center`}>
      <span className={`${tile} h-16 w-16 !rounded-2xl !bg-[#fbeae3] !text-brick`}><Icon name="alert" className="h-8 w-8" /></span>
      <h1 className="mt-5 text-3xl font-extrabold text-navy">This page did not load</h1>
      <p className="mt-2 text-lg text-muted">The database did not answer. Nothing was changed. Try again in a moment.</p>
      <button type="button" onClick={() => retry()} className={`${primary} mt-6`}><Icon name="retry" /> Try again</button>
    </div>
  );
}
