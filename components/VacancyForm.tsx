"use client";

import { useEffect, useRef, useState, useTransition, type ComponentProps, type ReactNode } from "react";
import Link from "next/link";
import { apply, type ApplyResult } from "@/app/(site)/vacancies/actions";
import { genders, qualifications, states, whatsappLink } from "@/lib/vacancy-options";
import Icon from "./Icon";

interface Props {
  vacancy: { slug: string; title: string; question: string; declaration: string; thanks: string; whatsapp: string };
  latestBirth: string;
  lastDate: string;
}

export default function VacancyForm({ vacancy, latestBirth, lastDate }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState<ApplyResult | null>(null);
  const [sent, setSent] = useState<{ number?: number; name: string; district: string } | null>(null);
  const [sending, start] = useTransition();
  const errors = result?.errors ?? {};
  useEffect(() => { if (sent) done.current?.focus(); }, [sent]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    start(async () => {
      const answer = await apply(vacancy.slug, data).catch(() => ({ ok: false, message: "Your application could not be sent. Check your internet connection and try again." }));
      setResult(answer);
      if (answer.ok) setSent({ number: "number" in answer ? answer.number : undefined, name: String(data.get("name")), district: String(data.get("district")) });
      else setTimeout(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-wrong]")?.focus(), 50);
    });
  };

  if (sent) {
    const text = `Hello, I applied for ${vacancy.title}.${sent.number ? ` Application number: ${sent.number}.` : ""} Name: ${sent.name}. District: ${sent.district}. My photo is attached.`;
    return (
      <div ref={done} tabIndex={-1} className="enter scroll-mt-40 rounded-2xl border border-line bg-white p-7 text-center outline-none sm:p-10">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#1c6b43] text-white"><Icon name="check" className="h-9 w-9" /></span>
        <h3 className="mt-4 text-3xl font-extrabold text-navy">Application received</h3>
        {sent.number && <p className="mt-3 text-lg">Your application number is <strong className="font-display text-2xl text-brick">{sent.number}</strong>. Please note it down.</p>}
        <p className="mx-auto mt-2 max-w-xl text-lg">{vacancy.thanks}</p>
        {vacancy.whatsapp && <p className="mt-6"><a href={whatsappLink(vacancy.whatsapp, text)} target="_blank" rel="noopener noreferrer" className="btn-main min-h-12"><Icon name="chat" /> Send your photo on WhatsApp</a></p>}
      </div>
    );
  }

  const field = (name: string) => ({ name, id: name, error: errors[name] });
  return (
    <form
      ref={form} onSubmit={submit}
      onChange={(e) => { const { name } = e.target as unknown as HTMLInputElement; if (errors[name]) setResult((r) => ({ ...r!, errors: Object.fromEntries(Object.entries(r!.errors!).filter(([k]) => k !== name)) })); }}
      className="rounded-2xl border border-line bg-white p-5 sm:p-8"
    >
      <p className="mb-7 text-muted">Everything is required unless it says optional. Last date to apply: <strong className="text-ink">{lastDate}</strong>.</p>

      <Part n={1} title="Personal details">
        <Input {...field("name")} label="Full name" maxLength={80} autoComplete="name" required wide />
        <Input {...field("guardian")} label="Father's or husband's name" maxLength={80} required />
        <Input {...field("birth_date")} label="Date of birth" type="date" min="1920-01-02" max={latestBirth} autoComplete="bday" required />
        <fieldset className="sm:col-span-2">
          <legend className="mb-1.5 font-semibold">Gender</legend>
          <div className="grid gap-2.5 min-[420px]:grid-cols-3">
            {genders.map((g) => (
              <label key={g} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-[#7f95ad] px-3.5 transition-colors hover:border-navy has-checked:border-navy has-checked:bg-mist has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy">
                <input type="radio" name="gender" value={g} required data-wrong={errors.gender ? true : undefined} aria-describedby={errors.gender ? "gender-error" : undefined} className="peer sr-only" />
                <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-navy after:h-4 after:w-4 after:scale-0 after:rounded-full after:bg-navy after:transition-transform after:duration-200 peer-checked:after:scale-100" />
                <span className="font-semibold">{g}</span>
              </label>
            ))}
          </div>
          <Wrong id="gender-error">{errors.gender}</Wrong>
        </fieldset>
      </Part>

      <Part n={2} title="Contact and address">
        <Input {...field("mobile")} label="Mobile number (WhatsApp)" type="tel" inputMode="tel" maxLength={16} autoComplete="tel" placeholder="10 digits" required />
        <Input {...field("mobile_2")} label="Another mobile number" type="tel" inputMode="tel" maxLength={16} placeholder="10 digits" />
        <Input {...field("email")} label="Email" type="email" maxLength={120} autoComplete="email" required wide />
        <Select {...field("state")} label="State" options={states} required />
        <Input {...field("district")} label="District you are applying for" maxLength={60} required />
        <Area {...field("address")} label="Full address" maxLength={300} rows={3} placeholder="House number, street, village or town, mandal or taluk" autoComplete="street-address" required />
        <Input {...field("pin")} label="PIN code" inputMode="numeric" maxLength={6} pattern="[1-9][0-9]{5}" title="6 digits" autoComplete="postal-code" required />
      </Part>

      <Part n={3} title="Qualification and work">
        <Select {...field("qualification")} label="Highest qualification" options={qualifications} required />
        <Input {...field("qualification_details")} label="Course and institute" maxLength={160} placeholder="For example: B.Sc, Osmania University" required />
        <Input {...field("occupation")} label="Present work" maxLength={120} placeholder="For example: teacher" required wide />
        <Area {...field("experience")} label="Experience" maxLength={1000} rows={3} placeholder="Teaching, social service or leadership" />
      </Part>

      <Part n={4} title="Your statement">
        <Area {...field("statement")} label={vacancy.question} maxLength={1500} rows={5} required />
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3.5 rounded-lg border border-[#7f95ad] bg-mist/60 p-4 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy">
            <input type="checkbox" name="declaration" value="yes" required aria-invalid={errors.declaration ? true : undefined} aria-describedby={errors.declaration ? "declaration-error" : undefined} className="mt-1 h-5 w-5 shrink-0 accent-navy" />
            <span>{vacancy.declaration}</span>
          </label>
          <Wrong id="declaration-error">{errors.declaration}</Wrong>
        </div>
      </Part>

      {/* Hidden from people. Automatic form fillers write here, and what they send is dropped. */}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <button type="submit" disabled={sending} className="btn-main min-h-13 w-full cursor-pointer text-lg disabled:opacity-70"><Icon name="form" /> {sending ? "Sending…" : "Send application"}</button>
      <div role="status">{result?.message && <p className="mt-3 rounded-lg border border-brick/40 bg-[#fdf3ee] px-4 py-3 font-semibold text-brick-deep">{result.message}</p>}</div>
      <p className="mt-4 text-center text-muted">Your details are only used for this selection. <Link href="/privacy" className="textlink">Privacy</Link></p>
    </form>
  );
}

const Part = ({ n, title, children }: { n: number; title: string; children: ReactNode }) => (
  <div role="group" aria-labelledby={`part-${n}`} className="mb-9">
    <h3 id={`part-${n}`} className="mb-5 flex items-center gap-3 border-b border-line pb-3 text-xl font-bold text-navy"><span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-navy text-lg text-white">{n}</span>{title}</h3>
    <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">{children}</div>
  </div>
);

const Wrong = ({ id, children }: { id: string; children?: string }) => (children ? <p id={id} className="mt-1 font-semibold text-brick-deep">{children}</p> : null);

interface Common { id: string; name: string; label: string; error?: string; required?: boolean }
const parts = ({ id, error }: Common) => ({ "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined, className: `field mt-1 font-normal ${error ? "border-brick" : ""}` });
const Name = ({ label, required }: Common) => <>{label}{!required && <span className="font-normal text-muted"> (optional)</span>}</>;

function Input({ wide, ...props }: Common & { wide?: boolean } & ComponentProps<"input">) {
  const { label, error, ...input } = props;
  return <div className={wide ? "sm:col-span-2" : ""}><label className="block font-semibold"><Name {...props} label={label} /><input {...input} {...parts(props)} /></label><Wrong id={`${props.id}-error`}>{error}</Wrong></div>;
}
function Area(props: Common & ComponentProps<"textarea">) {
  const { label, error, ...input } = props;
  return <div className="sm:col-span-2"><label className="block font-semibold"><Name {...props} label={label} /><textarea {...input} {...parts(props)} /></label><Wrong id={`${props.id}-error`}>{error}</Wrong></div>;
}
function Select({ options, ...props }: Common & { options: string[] }) {
  return (
    <div>
      <label className="block font-semibold"><Name {...props} /><select id={props.id} name={props.name} required={props.required} defaultValue="" {...parts(props)}><option value="">Choose one</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>
      <Wrong id={`${props.id}-error`}>{props.error}</Wrong>
    </div>
  );
}
