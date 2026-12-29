import type { MetadataRoute } from "next";
import { navItems } from "@/components/nav-items";
import { exams } from "@/data/exams";
import { notices } from "@/data/notices";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navItems.map((n) => n.href), ...exams.map((e) => `/exams/${e.slug}`), ...notices.map((n) => `/notices/${n.id}`), "/faq", "/privacy", "/terms"].map((path) => ({ url: `${site.url}${path}` }));
}
