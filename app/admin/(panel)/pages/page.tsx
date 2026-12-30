import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { GuardLink } from "@/components/admin/AdminUI";
import PageTitle from "@/components/admin/PageTitle";
import { tile } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { requireAdmin } from "@/lib/admin/auth";
import { pages } from "@/lib/admin/config";

export const metadata: Metadata = { title: "Page text and photos" };

export default async function PagesPage() {
  await requireAdmin();
  return (
    <>
      <PageTitle title="Page text and photos" text="Pick a page to change its text and photos. The menu and the website details are here too." />
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {pages.map((p, i) => (
          <li key={p.key} className="appear" style={{ "--i": i } as CSSProperties}>
            <GuardLink href={`/admin/pages/${p.key}`} className="lift flex h-full items-center gap-4 rounded-3xl bg-white p-4">
              <span className={`${tile} h-12 w-12`}><Icon name={p.icon} className="h-6 w-6" /></span>
              <span className="min-w-0"><strong className="block text-lg font-bold leading-tight text-navy">{p.title}</strong><span className="mt-0.5 block leading-snug text-muted">{p.text}</span></span>
            </GuardLink>
          </li>
        ))}
      </ul>
    </>
  );
}
