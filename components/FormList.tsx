import Link from "next/link";
import { countdown, formStatus, longDate, type FormStatus } from "@/lib/dates";
import type { ApplicationForm } from "@/lib/types";
import Icon from "./Icon";

const statusStyle: Record<FormStatus, { label: string; className: string }> = {
  open: { label: "Open now", className: "bg-[#1c6b43] text-white" },
  soon: { label: "Opening soon", className: "bg-[#fbe9bd] text-[#5a4104]" },
  closed: { label: "Closed", className: "bg-[#e4e9ef] text-[#3d4b61]" },
  unannounced: { label: "Dates not announced", className: "border border-line bg-white text-muted" },
};
const order: FormStatus[] = ["open", "soon", "unannounced", "closed"];
const card = "rounded-xl border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-navy/40 hover:shadow-[0_24px_48px_-32px_rgb(15_41_71/0.7)]";

/** What matters next: the opening day of a coming form, the last day of an open one. */
const sortDate = ({ form, status }: { form: ApplicationForm; status: FormStatus }) => (status === "soon" ? form.opens : form.closes) ?? "";

/** Forms with dates are full-width cards. Forms still waiting for dates are smaller, side by side. */
export default function FormList({ forms, today }: { forms: ApplicationForm[]; today: string }) {
  const rows = forms
    .map((form) => ({ form, status: formStatus(form, today) }))
    .sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || sortDate(a).localeCompare(sortDate(b)));

  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {rows.map(({ form, status }) => {
        const badge = <span className={`inline-block rounded-sm px-2 font-semibold ${statusStyle[status].className}`}>{statusStyle[status].label}</span>;
        const about = <Link href={`/exams/${form.exam.slug}`} className="textlink">About {form.exam.short}</Link>;
        const action = (
          <a href={form.applyUrl} target="_blank" rel="noopener noreferrer" className={status === "open" ? "btn-main" : "btn-quiet"}>
            {status === "open" ? "Apply on official site" : "Official site"} <Icon name="external" className="h-4 w-4" />
            <span className="sr-only">for {form.title} (opens in a new tab)</span>
          </a>
        );

        if (!form.opens || !form.closes) {
          return (
            <li key={form.id} className={`${card} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6`}>
              <div>
                <h3 className="text-xl font-bold leading-snug text-navy">{form.title}</h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">{badge}{about}</p>
                {form.note && <p className="mt-1.5">{form.note}</p>}
              </div>
              {action}
            </li>
          );
        }

        const steps = [["Apply from", longDate(form.opens)], ["Last date", longDate(form.closes)], ...(form.examDate ? [["Exam", form.examDate]] : [])];
        return (
          <li key={form.id} className={`${card} overflow-clip lg:col-span-2`}>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h3 className="text-xl font-bold leading-snug text-navy sm:text-2xl">{form.title}</h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  {badge}
                  {status === "soon" && <span className="font-semibold">Opens {countdown(form.opens, today).toLowerCase()}</span>}
                  {status === "open" && <span className="font-semibold">Closes {countdown(form.closes, today).toLowerCase()}</span>}
                  {about}
                </p>
                {form.note && <p className="mt-1.5">{form.note}</p>}
              </div>
              {action}
            </div>
            <dl className="grid border-t border-line bg-mist sm:grid-cols-3">
              {steps.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-2.5 last:border-b-0 sm:block sm:border-b-0 sm:border-r sm:px-6 sm:py-3.5 sm:last:border-r-0">
                  <dt className="text-muted">{label}</dt>
                  <dd className={`font-display text-lg font-bold leading-tight ${label === "Last date" ? "text-brick" : "text-navy"}`}>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}
