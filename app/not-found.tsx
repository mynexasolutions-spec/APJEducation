import type { Metadata } from "next";
import NotFoundPage from "@/components/NotFoundPage";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "Page not found" };

/** For addresses that match no page at all, so the header and footer are added here. */
export default function NotFound() {
  return <SiteShell><NotFoundPage /></SiteShell>;
}
