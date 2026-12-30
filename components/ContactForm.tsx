"use client";

import { useRef, useState, useTransition } from "react";
import { sendMessage, type ContactResult } from "@/app/(site)/contact/actions";
import Icon from "./Icon";

const MESSAGE_MAX = 1000;

export default function ContactForm({ topics, exams, thanks }: { topics: string[]; exams: { slug: string; short: string }[]; thanks: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<ContactResult | null>(null);
  const [length, setLength] = useState(0);
  const [sending, startSending] = useTransition();

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startSending(async () => {
      const answer = await sendMessage(data).catch(() => ({ ok: false, message: "Your message could not be sent. Check your internet connection and try again." }));
      setResult(answer.ok ? { ok: true, message: answer.message || thanks } : answer);
      if (answer.ok) { form.current?.reset(); setLength(0); }
    });
  };

  return (
    <form ref={form} onSubmit={submit} onChange={() => setResult(null)} className="mt-6 space-y-5">
      <fieldset>
        <legend className="mb-2 font-semibold">What is it about?</legend>
        {/* Works like an answer sheet: the chosen bubble gets filled in. */}
        <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
          {topics.map((topic, i) => (
            <label key={topic} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-[#b7c9d9] px-3.5 transition-colors hover:border-navy has-checked:border-navy has-checked:bg-mist has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy">
              <input type="radio" name="topic" value={topic} defaultChecked={i === 0} className="peer sr-only" />
              <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-navy after:h-4 after:w-4 after:scale-0 after:rounded-full after:bg-navy after:transition-transform after:duration-200 peer-checked:after:scale-100" />
              <span className="font-semibold leading-tight">{topic}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">Your name<input name="name" required maxLength={80} autoComplete="name" className="field mt-1 min-h-12 font-normal" /></label>
        <label className="font-semibold">Email<input name="email" type="email" required maxLength={120} autoComplete="email" className="field mt-1 min-h-12 font-normal" /></label>
      </div>

      <label className="block font-semibold">
        Exam
        <select name="exam" defaultValue="" className="field mt-1 min-h-12 font-normal">
          <option value="">Not about one exam</option>
          {exams.map((x) => <option key={x.slug} value={x.slug}>{x.short}</option>)}
        </select>
      </label>

      <div>
        <label htmlFor="message" className="flex items-baseline justify-between gap-4 font-semibold">
          Message <span className="font-normal text-muted" aria-hidden="true">{length} / {MESSAGE_MAX}</span>
        </label>
        <textarea id="message" name="message" required maxLength={MESSAGE_MAX} rows={5} onChange={(e) => setLength(e.target.value.length)} placeholder="For example: please add the NEET 2023 paper" className="field mt-1 resize-y font-normal" />
      </div>

      {/* Hidden from people. Automatic form fillers write here, and their messages are dropped. */}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <div>
        <button type="submit" disabled={sending} className="btn-main min-h-12 w-full px-8 disabled:opacity-70 sm:w-auto"><Icon name="mail" /> {sending ? "Sending…" : "Send message"}</button>
        <p role="status">
          {result && (
            <span className={`enter mt-3 block rounded-lg border px-4 py-3 font-semibold ${result.ok ? "border-[#1c6b43]/40 bg-[#eaf5ee] text-[#14512f]" : "border-brick/40 bg-[#fdf3ee] text-brick-deep"}`}>{result.message}</span>
          )}
        </p>
      </div>
    </form>
  );
}
