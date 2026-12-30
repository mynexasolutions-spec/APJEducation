import type { Metadata } from "next";
import { GuardLink } from "@/components/admin/AdminUI";
import ApplicationList from "@/components/admin/ApplicationList";
import PageTitle from "@/components/admin/PageTitle";
import { quiet, segment, segments } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { filterQuery, findApplications, readFilter, statuses, type Filter } from "@/lib/admin/applications";
import { requireAdmin } from "@/lib/admin/auth";
import { readAll } from "@/lib/supabase/read-all";

export const metadata: Metadata = { title: "Applications" };
const PER_PAGE = 25;

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { db } = await requireAdmin();
  const params = await searchParams;
  const filter = readFilter(params);
  const page = Math.min(10_000, Math.max(1, Math.trunc(Number(params.page)) || 1));
  const [{ rows, count }, vacancies] = await Promise.all([findApplications(db, filter, (page - 1) * PER_PAGE, PER_PAGE), readAll(db, "vacancies", "last_date desc")]);
  const link = (change: Partial<Filter>, p = 1) => {
    const query = filterQuery({ ...filter, ...change });
    if (p > 1) query.set("page", String(p));
    return `/admin/applications${query.size ? `?${query}` : ""}`;
  };
  const posts = Object.fromEntries(vacancies.map((v) => [String(v.id), String(v.title)]));

  return (
    <>
      <PageTitle title="Applications" text="Sent through the vacancy form. Only admins can see them.">
        {count > 0 && <a href={`/admin/applications/export?${filterQuery(filter)}`} download className={quiet}><Icon name="download" /> Download for Excel</a>}
      </PageTitle>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <nav aria-label="Filter applications">
          <ul className={segments}>
            {(["", ...statuses] as const).map((s) => (
              <li key={s}><GuardLink href={link({ status: s })} aria-current={s === filter.status ? "page" : undefined} className={`${segment} capitalize`}>{s || "All"}</GuardLink></li>
            ))}
          </ul>
        </nav>
        <form action="/admin/applications" className="flex min-w-0 flex-1 basis-72 flex-wrap gap-2">
          {filter.status && <input type="hidden" name="status" value={filter.status} />}
          {vacancies.length > 1 && (
            <select name="vacancy" aria-label="Post" defaultValue={filter.vacancy} className="field w-auto max-w-full"><option value="">All posts</option>{vacancies.map((v) => <option key={String(v.id)} value={String(v.id)}>{String(v.title)}</option>)}</select>
          )}
          <input type="search" name="q" defaultValue={filter.q} maxLength={60} aria-label="Search applications" placeholder="Name, district, mobile or number" className="field min-w-0 flex-1 basis-48" />
          <button type="submit" className={quiet}><Icon name="search" /> Search</button>
        </form>
      </div>
      <p role="status" className="mb-4 text-muted">{count === 1 ? "1 application" : `${count.toLocaleString("en-IN")} applications`}{filter.q && <> for “{filter.q}”. <GuardLink href={link({ q: "" })} className="textlink">Clear the search</GuardLink></>}</p>
      <ApplicationList applications={rows} posts={posts} filtered={!!(filter.status || filter.q || filter.vacancy)} />
      <div className="mt-5 flex gap-3">
        {page > 1 && <GuardLink href={link({}, page - 1)} className={quiet}>Newer</GuardLink>}
        {count > page * PER_PAGE && <GuardLink href={link({}, page + 1)} className={quiet}>Older</GuardLink>}
      </div>
    </>
  );
}
