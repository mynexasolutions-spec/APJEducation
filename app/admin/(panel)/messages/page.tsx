import type { Metadata } from "next";
import { GuardLink } from "@/components/admin/AdminUI";
import MessageList from "@/components/admin/MessageList";
import PageTitle from "@/components/admin/PageTitle";
import { quiet, segment, segments } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { readAll } from "@/lib/supabase/read-all";

export const metadata: Metadata = { title: "Messages" };
const PER_PAGE = 25;
const tabs = [["", "All"], ["new", "New"], ["read", "Read"], ["done", "Done"]];

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  const { db } = await requireAdmin();
  const params = await searchParams;
  const status = tabs.some(([v]) => v === params.status) ? params.status! : "";
  const page = Math.min(10_000, Math.max(1, Math.trunc(Number(params.page)) || 1));
  let query = db.from("contact_messages").select("*", { count: "exact" }).order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  const [{ data, count, error }, exams] = await Promise.all([query.range((page - 1) * PER_PAGE, page * PER_PAGE - 1), readAll(db, "exams", "sort")]);
  if (error && error.code !== "PGRST103") throw new Error(error.message);
  const link = (p: number, s = status) => `/admin/messages?${new URLSearchParams({ ...(s && { status: s }), ...(p > 1 && { page: String(p) }) })}`;
  const name = new Map(exams.map((e) => [e.slug, String(e.short)]));

  return (
    <>
      <PageTitle title="Messages" text="Sent through the contact page. Reply from your own email." />
      <nav aria-label="Filter messages" className="mb-5">
        <ul className={segments}>
          {tabs.map(([value, label]) => (
            <li key={value}><GuardLink href={link(1, value)} aria-current={value === status ? "page" : undefined} className={segment}>{label}</GuardLink></li>
          ))}
        </ul>
      </nav>
      <MessageList messages={(data ?? []).map((m) => ({ ...m, exam: m.exam ? (name.get(m.exam) ?? m.exam) : null }))} />
      <div className="mt-5 flex gap-3">
        {page > 1 && <GuardLink href={link(page - 1)} className={quiet}>Newer</GuardLink>}
        {(count ?? 0) > page * PER_PAGE && <GuardLink href={link(page + 1)} className={quiet}>Older</GuardLink>}
      </div>
    </>
  );
}
