import type { MetadataRoute } from "next";
import { sitePages } from "@/components/nav-items";
import { getExams, getNotices, getVacancies } from "@/lib/content";
import { siteUrl } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [exams, notices, vacancies] = await Promise.all([getExams(), getNotices(), getVacancies()]);
  return [...sitePages, ...exams.map((e) => `/exams/${e.slug}`), ...notices.map((n) => `/notices/${n.slug}`), ...vacancies.map((v) => `/vacancies/${v.slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
