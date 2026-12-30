"use client";

import { useTransition, type CSSProperties } from "react";
import Icon from "@/components/Icon";
import { deleteApplication, setApplicationStatus } from "@/lib/admin/actions";
import type { Application, Status } from "@/lib/admin/applications";
import { longDate } from "@/lib/dates";
import { whatsappLink } from "@/lib/vacancy-options";
import { useUI } from "./AdminUI";
import DeleteButton from "./DeleteButton";
import { card, NO_CONNECTION, primary, quiet, segment, segments, tile } from "./ui";

const when = (d: string) => new Date(d).toLocaleString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const tone: Record<Status, string> = { new: "bg-[#fbeecb] text-[#5a4104]", shortlisted: "bg-[#e2edf6] text-navy", selected: "bg-[#dcf1e4] text-[#14532f]", rejected: "bg-[#eceff3] text-[#43536d]" };

export default function ApplicationList({ applications, posts, filtered }: { applications: Application[]; posts: Record<string, string>; filtered: boolean }) {
  const { notify } = useUI();
  const [busy, start] = useTransition();
  const move = (a: Application, status: Status) => start(async () => {
    const result = await setApplicationStatus(a.id, status).catch(() => NO_CONNECTION);
    notify(result.ok ? `${a.name} is marked as ${status}.` : result.message!, !result.ok);
  });

  if (applications.length === 0) {
    return (
      <div className={`${card} grid justify-items-center gap-3 px-6 py-12 text-center`}>
        <span className={`${tile} h-14 w-14`}><Icon name="briefcase" className="h-7 w-7" /></span>
        <p className="text-lg font-semibold">{filtered ? "No applications match." : "No applications yet."}</p>
      </div>
    );
  }
  return (
    <ul className="space-y-4">
      {applications.map((a, i) => {
        const post = posts[a.vacancy] ?? "";
        const facts: [string, string | null][] = [
          ["Father or husband", a.guardian], ["Date of birth", longDate(a.birth_date)], ["Gender", a.gender], ["Another mobile", a.mobile_2],
          ["Address", `${a.address}, ${a.state} ${a.pin}`], ["Course and institute", a.qualification_details], ["Present work", a.occupation], ["Experience", a.experience], ["Statement", a.statement],
        ];
        return (
          <li key={a.id} style={{ "--i": Math.min(i, 8) } as CSSProperties} className={`appear ${card} p-5 sm:p-6 ${a.status === "new" ? "!ring-2 !ring-gold" : ""}`}>
            <article aria-labelledby={`a-${a.number}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id={`a-${a.number}`} className="break-words text-xl font-bold text-navy">{a.name} <span className={`ml-1 rounded-full px-2.5 py-0.5 align-middle font-sans text-base font-semibold capitalize ${tone[a.status]}`}>{a.status}</span></h2>
                <p className="text-muted">No. {a.number}, <time dateTime={a.created_at}>{when(a.created_at)}</time></p>
              </div>
              <p className="break-words text-lg">{a.district}, {a.state}</p>
              <p className="break-words text-muted">{[post, a.qualification, a.mobile, a.email].filter(Boolean).join(" · ")}</p>
              <details className="group mt-3">
                <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-lg font-semibold text-brick underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                  <Icon name="up" className="h-5 w-5 rotate-180 transition-transform group-open:rotate-0" /> Full application<span className="sr-only"> of {a.name}</span>
                </summary>
                <dl className="mt-2 grid gap-x-8 gap-y-3 rounded-2xl bg-mist p-4 sm:grid-cols-2 sm:p-5">
                  {facts.filter(([, v]) => v).map(([label, value]) => (
                    <div key={label} className={["Address", "Experience", "Statement"].includes(label) ? "sm:col-span-2" : ""}><dt className="text-[#4a5a73]">{label}</dt><dd className="whitespace-pre-line break-words font-semibold">{value}</dd></div>
                  ))}
                </dl>
              </details>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a href={whatsappLink(a.mobile, `Hello ${a.name}, this is about your application no. ${a.number}${post ? ` for ${post}` : ""}.`)} target="_blank" rel="noopener noreferrer" className={primary}><Icon name="chat" /> WhatsApp</a>
                <a href={`tel:+91${a.mobile}`} className={quiet}><Icon name="phone" /> Call</a>
                <a href={`mailto:${encodeURIComponent(a.email)}`} className={quiet}><Icon name="mail" /> Email</a>
                <DeleteButton name={`the application of ${a.name}`} action={() => deleteApplication(a.id)} done="Application deleted." />
              </div>
              <div role="group" aria-label={`Status of ${a.name}`} className={`mt-4 ${segments}`}>
                {(Object.keys(tone) as Status[]).map((s) => <button key={s} type="button" disabled={busy} aria-pressed={a.status === s} onClick={() => a.status !== s && move(a, s)} className={`${segment} capitalize disabled:cursor-wait`}>{s}</button>)}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
