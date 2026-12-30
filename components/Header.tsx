"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navIcon } from "./nav-items";
import Icon from "./Icon";

interface Props {
  site: { name: string; nameHi: string; tagline: string; taglineHi: string; logo: string; menuNote: string };
  items: { label: string; href: string }[];
}

export default function Header({ site, items }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close it when the page changes (browser Back too) and when the window grows to the desktop menu.
  useEffect(() => menu.current?.close(), [pathname]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-sky shadow-md">
      <div className="wrap flex items-center justify-between gap-3 py-2">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image src={site.logo} alt="" width={56} height={56} priority className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14" />
          <span className="min-w-0 font-display leading-tight text-navy-deep">
            <span className="block text-xl font-extrabold sm:text-2xl">{site.name}</span>
            <span lang="hi" className="block text-base font-semibold">{site.nameHi}</span>
          </span>
        </Link>
        <p className="hidden text-right leading-snug text-navy-deep lg:block">
          <span className="block font-semibold">{site.tagline}</span>
          <span lang="hi" className="block">{site.taglineHi}</span>
        </p>
        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-haspopup="dialog"
          aria-label="Open menu"
          className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-md bg-navy text-white lg:hidden"
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </div>

      <nav aria-label="Main" className="hidden bg-navy lg:block">
        <ul className="wrap flex">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`relative block whitespace-nowrap px-3 pb-2.5 pt-2 text-white transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:bg-gold after:transition-transform after:duration-300 xl:px-4 ${
                  isActive(item.href) ? "bg-navy-deep font-semibold" : "after:scale-x-0 hover:bg-navy-deep hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sidebar for phones and tablets. A native dialog keeps focus inside and closes with Escape. */}
      <dialog
        ref={menu}
        id="mobile-menu"
        aria-label="Menu"
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        className="drawer ml-auto h-dvh max-h-none w-[min(20rem,86vw)] max-w-none bg-navy-deep text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b-4 border-gold bg-sky px-4 py-3 text-navy-deep">
            <span className="flex items-center gap-3">
              <Image src={site.logo} alt="" width={56} height={56} className="h-12 w-12 shrink-0" />
              <span className="font-display leading-tight">
                <span className="block text-lg font-extrabold">{site.name}</span>
                <span lang="hi" className="block text-base font-semibold">{site.nameHi}</span>
              </span>
            </span>
            <button type="button" onClick={close} aria-label="Close menu" className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-md bg-navy text-white">
              <Icon name="close" className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Main" className="flex-1 overflow-y-auto overscroll-contain p-3">
            <ul className="space-y-1">
              {items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-12 items-center gap-3.5 rounded-lg px-3.5 text-lg transition-colors ${active ? "bg-white/12 font-semibold text-[#f3cf74]" : "hover:bg-white/8"}`}
                    >
                      <Icon name={navIcon(item.href)} className={`h-6 w-6 ${active ? "" : "text-[#b9cde0]"}`} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="border-t border-white/15 p-4">
            <Link href="/faq" onClick={close} className="btn w-full border border-white/35 hover:border-[#f3cf74]">
              <Icon name="help" /> Questions and Answers
            </Link>
            <p lang="hi" className="mt-3 text-center text-[#b9cde0]">{site.menuNote}</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
