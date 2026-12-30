"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "@/components/Icon";
import { signOut } from "@/lib/admin/actions";
import { GuardLink, useUI } from "./AdminUI";
import Search from "./Search";
import { OPEN_SEARCH } from "./SearchButton";

export interface NavLink { href: string; label: string; icon: IconName; badge?: number }
interface Props { site: { name: string; logo: string }; email: string; groups: { title?: string; links: NavLink[] }[] }
const square = "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fbeecb] text-navy-deep";

export default function Shell({ children, ...props }: Props & { children: React.ReactNode }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [searching, setSearching] = useState(false);
  const close = () => menu.current?.close();
  const search = () => { close(); setSearching(true); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      if (!document.querySelector("dialog[open]")) setSearching(true);
    };
    const onSearch = () => setSearching(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH, onSearch);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener(OPEN_SEARCH, onSearch); };
  }, []);

  return (
    <div className="lg:pl-68">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-white px-4 lg:hidden">
        <Brand {...props} close={close} />
        <div className="flex gap-2">
          <button type="button" onClick={search} aria-label="Find anything" className={square}><Icon name="search" /></button>
          <button type="button" onClick={() => menu.current?.showModal()} aria-haspopup="dialog" aria-label="Open menu" className={square}><Icon name="menu" className="h-6 w-6" /></button>
        </div>
      </header>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-68 border-r border-line bg-white lg:block"><Menu {...props} close={close} search={search} /></aside>
      <dialog ref={menu} aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close(); }} className="drawer h-dvh w-[min(19rem,86vw)] bg-white"><Menu {...props} close={close} search={search} phone /></dialog>

      <main id="main" className="mx-auto w-full max-w-[96rem] px-4 pb-32 pt-6 sm:px-6 lg:px-8 lg:pt-9">{children}</main>
      {searching && <Search onClose={() => setSearching(false)} />}
    </div>
  );
}

const Brand = ({ site, close }: Props & { close: () => void }) => (
  <GuardLink href="/admin" onLeave={close} className="flex min-w-0 items-center gap-3">
    <Image src={site.logo} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-contain" />
    <span className="min-w-0 font-display text-lg font-bold leading-tight text-navy"><span className="block truncate">{site.name}</span><span className="block text-base font-semibold text-brick">Dashboard</span></span>
  </GuardLink>
);

function Menu({ phone, search, ...props }: Props & { phone?: boolean; close: () => void; search: () => void }) {
  const { groups, email, close } = props;
  const pathname = usePathname();
  const { mayLeave } = useUI();
  const foot = "flex min-h-10 w-full items-center justify-center gap-2 rounded-xl font-semibold text-navy ring-1 ring-inset ring-line transition hover:ring-navy";

  // Of all links that lead here, the longest one is the current page.
  const current = groups.flatMap((g) => g.links).filter((l) => pathname === l.href || (l.href !== "/admin" && pathname.startsWith(`${l.href}/`))).sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <span aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#f6da8a]/50 blur-3xl" />
      <div className="relative flex h-18 shrink-0 items-center justify-between gap-3 px-5 lg:h-16">
        <Brand {...props} />
        {phone && <button type="button" onClick={close} aria-label="Close menu" className={square}><Icon name="close" /></button>}
      </div>
      <div className="relative px-3">
        <button type="button" onClick={search} className="flex min-h-11 w-full items-center gap-3 rounded-xl bg-white px-3 text-muted ring-1 ring-inset ring-line transition hover:text-ink hover:ring-navy">
          <Icon name="search" className="h-5 w-5 text-brick" /> Find anything
          {!phone && <kbd className="ml-auto rounded-md bg-mist px-1.5 py-0.5 font-sans text-sm">Ctrl K</kbd>}
        </button>
      </div>
      {/* The links get a little shorter on a low screen, so the whole menu fits. */}
      <nav aria-label="Dashboard" className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-2 pt-3 lg:pt-2">
        {groups.map((g, i) => (
          <div key={g.title ?? i} className={i ? "mt-4 lg:mt-2" : ""}>
            {g.title && <h2 className="px-3 pb-1 font-sans text-base font-normal text-muted lg:pb-0.5">{g.title}</h2>}
            <ul>
              {g.links.map((l) => (
                <li key={l.href}>
                  <GuardLink
                    href={l.href} onLeave={close} aria-current={l.href === current ? "page" : undefined}
                    className="group flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold leading-tight text-[#43536d] transition hover:bg-mist hover:text-navy lg:min-h-[clamp(1.875rem,calc((100svh-20.5rem)/15),2.75rem)] aria-[current=page]:bg-linear-to-r aria-[current=page]:from-[#e3b03c] aria-[current=page]:to-[#f6da8a] aria-[current=page]:text-navy-deep aria-[current=page]:shadow-[0_12px_26px_-14px_rgb(140_98_10/0.9)]"
                  >
                    <Icon name={l.icon} className="h-5 w-5 text-brick group-aria-[current=page]:text-navy-deep" />
                    <span className="flex-1">{l.label}</span>
                    {!!l.badge && <span className="rounded-full bg-brick px-2 text-sm font-bold leading-6 text-white">{l.badge}<span className="sr-only"> new</span></span>}
                  </GuardLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="relative shrink-0 border-t border-line p-3">
        <GuardLink href="/admin/account" onLeave={close} className="flex items-center gap-3 rounded-xl px-2 py-1 transition hover:bg-mist">
          <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy font-bold uppercase text-white">{email[0]}</span>
          <span className="min-w-0 leading-tight"><span className="block truncate" title={email}>{email}</span><span className="block text-muted">Change password</span></span>
        </GuardLink>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <a href="/" target="_blank" rel="noopener" className={foot}><Icon name="eye" /> Website</a>
          <button type="button" onClick={async () => { if (await mayLeave()) await signOut(); }} className={foot}><Icon name="logout" /> Log out</button>
        </div>
      </div>
    </div>
  );
}
