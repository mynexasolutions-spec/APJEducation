import type { CSSProperties } from "react";
import Image from "next/image";
import { GuardLink } from "@/components/admin/AdminUI";
import SearchButton from "@/components/admin/SearchButton";
import { ago, card, goldTile, quiet, tile } from "@/components/admin/ui";
import Icon, { type IconName } from "@/components/Icon";
import { requireAdmin } from "@/lib/admin/auth";
import { collections, pageByKey } from "@/lib/admin/config";
import { getContent, getSite } from "@/lib/content";
import { todayIST } from "@/lib/dates";
import { readAll } from "@/lib/supabase/read-all";

const quick: { href: string; icon: IconName; title: string; text: string }[] = [
  { href: "/admin/papers/new", icon: "paper", title: "Add a question paper", text: "Upload the PDF and pick the exam" },
  { href: "/admin/notices/new", icon: "bell", title: "Add a notice", text: "It comes first on the website" },
  { href: "/admin/pages/site?s=contact-details", icon: "phone", title: "Phone, email, address", text: "Changes everywhere at once" },
  { href: "/admin/pages/home?s=main-photo", icon: "image", title: "Home page photo", text: "The big photo at the top" },
];
const at = (i: number) => ({ "--i": i }) as CSSProperties;

export default async function Overview() {
  const { db } = await requireAdmin();
  const [site, home, messages, applications, content, ...lists] = await Promise.all([
    getSite(), getContent("home"),
    db.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(3),
    db.from("vacancy_applications").select("id", { count: "exact", head: true }).eq("status", "new"),
    readAll(db, "site_content", "key"),
    ...collections.map((c) => readAll(db, c.table, c.order)),
  ]);
  const today = todayIST();
  const rows = Object.fromEntries(collections.map((c, i) => [c.key, lists[i]]));
  const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

  const samples = (key: string) => rows[key].filter((r) => r.sample).length;
  const daysOld = Math.round((Date.parse(today) - Date.parse(site.datesCheckedOn)) / 86_400_000);
  const closed = rows.forms.filter((r) => r.closes && String(r.closes) < today).length;
  const ended = rows.vacancies.filter((r) => r.published && String(r.last_date) < today).length;
  const applied = applications.count ?? 0;
  const todo = [
    applied > 0 && { text: `${plural(applied, "new application")} for a vacancy`, href: "/admin/applications?status=new" },
    site.contactIsSample && { text: "Phone, email and address are still samples", href: "/admin/pages/site?s=contact-details" },
    samples("papers") > 0 && { text: `${plural(samples("papers"), "question paper is", "question papers are")} marked as Sample`, href: "/admin/papers" },
    samples("booklets") > 0 && { text: `${plural(samples("booklets"), "booklet is", "booklets are")} marked as Sample`, href: "/admin/booklets" },
    samples("events") > 0 && { text: `${plural(samples("events"), "event is", "events are")} marked as Sample`, href: "/admin/events" },
    closed > 0 && { text: `${plural(closed, "application form has", "application forms have")} closed. Remove or update ${closed === 1 ? "it" : "them"}.`, href: "/admin/forms" },
    ended > 0 && { text: `The last date of ${plural(ended, "vacancy", "vacancies")} has passed. Give a new date or hide ${ended === 1 ? "it" : "them"}.`, href: "/admin/vacancies" },
    daysOld > 14 && { text: `Exam dates were last checked ${daysOld} days ago`, href: "/admin/pages/site?s=going-live" },
    site.preview && { text: "Preview mode is on, so Google does not show the website", href: "/admin/pages/site?s=going-live" },
  ].filter((x) => !!x);

  const examName = new Map(rows.exams.map((e) => [e.slug, String(e.short)]));
  const recent = [
    ...collections.flatMap((c) => rows[c.key].map((r) => ({ name: c.name(r, examName.get(r.exam) ?? ""), where: c.title, href: `/admin/${c.key}/${r.id}`, when: String(r.updated_at ?? "") }))),
    ...content.map((r) => ({ name: pageByKey(String(r.key))?.title ?? "", where: "Website text", href: `/admin/pages/${r.key}`, when: String(r.updated_at ?? "") })),
  ].filter((r) => r.when && r.name).sort((a, b) => b.when.localeCompare(a.when)).slice(0, 5);
  const contact: [IconName, string, string][] = [["phone", "Phone", site.phone], ["mail", "Email", site.email], ["pin", "Address", site.address], ["clock", "Office hours", site.hours]];
  const second = rows.exams.find((e) => e.image)?.image;

  return (
    <>
      <section className="admin-glow appear relative isolate overflow-hidden rounded-3xl ring-1 ring-inset ring-line">
        <div className="grid items-center gap-x-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1.15fr_1fr] xl:px-14">
          <div>
            <h1 className="max-w-xl text-4xl font-extrabold text-navy sm:text-5xl sm:!leading-[1.06] 2xl:text-6xl">What do you want to <span className="warm-text">change today?</span></h1>
            <p className="mt-4 max-w-lg text-lg text-[#43536d]">Pick something, make your change, press Save. The website updates straight away.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <SearchButton />
              <a href="/" target="_blank" rel="noopener" className={`${quiet} min-h-12 px-5 text-lg`}><Icon name="eye" /> Open the website</a>
            </div>
          </div>
          <div aria-hidden="true" className="stage relative hidden justify-self-center pb-8 pr-10 lg:block">
            <Image src={home.heroImage} alt="" width={760} height={507} priority sizes="420px" className="aspect-[3/2] w-full max-w-[25rem] rotate-[-2.5deg] rounded-3xl border-[6px] border-white object-cover shadow-[0_34px_50px_-26px_rgb(15_41_71/0.75)]" />
            {!!second && <Image src={String(second)} alt="" width={380} height={253} sizes="200px" className="absolute bottom-0 right-0 aspect-[3/2] w-[44%] rotate-[4deg] rounded-2xl border-[5px] border-white object-cover shadow-[0_24px_36px_-18px_rgb(15_41_71/0.8)]" />}
          </div>
        </div>
      </section>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        {quick.map((q, i) => (
          <li key={q.href} className="appear" style={at(i + 1)}>
            <GuardLink href={q.href} className="lift flex h-full items-center gap-4 rounded-3xl bg-white p-4">
              <span className={`${goldTile} h-12 w-12`}><Icon name={q.icon} className="h-6 w-6" /></span>
              <span><strong className="block text-lg font-bold leading-tight text-navy">{q.title}</strong><span className="mt-0.5 block leading-snug text-muted">{q.text}</span></span>
            </GuardLink>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid items-start gap-x-8 gap-y-10 xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-navy">Your content</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {collections.map((c, i) => {
                const hidden = rows[c.key].filter((r) => !r.published).length;
                return (
                  <li key={c.key} className="appear" style={at(i + 3)}>
                    <GuardLink href={`/admin/${c.key}`} className="lift flex h-full items-center gap-4 rounded-3xl bg-white p-4 pr-5">
                      <span className={`${tile} h-12 w-12`}><Icon name={c.icon} className="h-6 w-6" /></span>
                      <span className="min-w-0 flex-1"><strong className="block text-lg font-bold leading-tight text-navy">{c.title}</strong><span className="block text-muted">{hidden ? `${hidden} hidden` : "All on the website"}</span></span>
                      <span className="font-display text-4xl font-extrabold leading-none text-navy">{rows[c.key].length}</span>
                    </GuardLink>
                  </li>
                );
              })}
            </ul>
          </section>

          <section>
            <div className="flex items-baseline justify-between gap-4"><h2 className="text-2xl font-bold text-navy">Latest messages</h2><GuardLink href="/admin/messages" className="textlink">All messages</GuardLink></div>
            <ul className={`${card} mt-4 divide-y divide-line px-5 sm:px-6`}>
              {(messages.data ?? []).map((m) => (
                <li key={m.id} className="flex items-start gap-4 py-4">
                  <span aria-hidden="true" className={`${tile} h-10 w-10 !rounded-full font-bold uppercase`}>{m.name[0]}</span>
                  <div className="min-w-0">
                    <p className="break-words font-semibold">{m.name} <span className="font-normal text-muted">{m.topic}, {ago(m.created_at)}</span> {m.status === "new" && <span className="rounded-full bg-[#fbeecb] px-2 font-semibold text-[#5a4104]">New</span>}</p>
                    <p className="line-clamp-2 break-words text-muted">{m.message}</p>
                  </div>
                </li>
              ))}
              {!messages.data?.length && <li className="py-5 text-muted">Messages from the contact page will appear here.</li>}
            </ul>
          </section>

          {recent.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-navy">Last changes</h2>
              <div className={`${card} mt-4 p-5 sm:p-6`}><ol className="relative space-y-4 before:absolute before:bottom-3 before:left-[5px] before:top-2 before:w-0.5 before:rounded-full before:bg-line">
                {recent.map((r, i) => (
                  <li key={r.href} className="relative pl-7">
                    <span aria-hidden="true" className={`absolute left-0 top-1.5 h-3 w-3 rounded-full ring-4 ring-white ${i ? "bg-[#9fb6cb]" : "bg-gold"}`} />
                    <GuardLink href={r.href} className="group block leading-snug">
                      <span className="line-clamp-2 break-words font-semibold underline-offset-4 group-hover:underline">{r.name}</span>
                      <span className="block text-muted">{r.where}, {ago(r.when)}</span>
                    </GuardLink>
                  </li>
                ))}
              </ol></div>
            </section>
          )}
        </div>

        <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-1">
          <section className={`${card} p-5 sm:p-6`}>
            <h2 className="text-xl font-bold text-navy">Needs your attention</h2>
            <ul className="mt-2 divide-y divide-line">
              {todo.map((item) => (
                <li key={item.text}>
                  <GuardLink href={item.href} className="group flex items-start gap-3 py-3 leading-snug">
                    <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-brick transition-colors group-hover:bg-brick" />
                    <span className="underline-offset-4 group-hover:underline">{item.text}</span>
                  </GuardLink>
                </li>
              ))}
              {todo.length === 0 && <li className="flex items-center gap-3 py-3"><Icon name="check" className="h-5 w-5 text-[#1c6b43]" /> Everything is up to date.</li>}
            </ul>
          </section>

          <section className={`${card} p-5 sm:p-6`}>
            <h2 className="text-xl font-bold text-navy">Contact details</h2>
            <ul className="mt-2 divide-y divide-line">
              {contact.map(([icon, label, value]) => (
                <li key={label}>
                  <GuardLink href="/admin/pages/site?s=contact-details" className="group flex items-center gap-3 py-2.5">
                    <Icon name={icon} className="h-5 w-5 text-brick" />
                    <span className="min-w-0 flex-1 leading-snug"><span className="block text-muted">{label}</span><span className="block break-words font-semibold underline-offset-4 group-hover:underline">{value || "Not added yet"}</span></span>
                  </GuardLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
