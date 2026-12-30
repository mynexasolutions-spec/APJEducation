import type { ReactNode } from "react";
import { getContent, getSite } from "@/lib/content";
import AnnouncementBar from "./AnnouncementBar";
import Footer from "./Footer";
import Header from "./Header";

/** Announcements, header, main area and footer around every public page. */
export default async function SiteShell({ children }: { children: ReactNode }) {
  const [site, menu] = await Promise.all([getSite(), getContent("menu")]);
  const { name, nameHi, tagline, taglineHi, logo, menuNote } = site;
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-md bg-white px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <AnnouncementBar />
      <Header site={{ name, nameHi, tagline, taglineHi, logo, menuNote }} items={menu.items} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
