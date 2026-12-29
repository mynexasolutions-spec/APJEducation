"use client";

import { useState } from "react";
import { exams } from "@/data/exams";
import Icon from "./Icon";

const topics = ["Missing paper", "Wrong link", "Suggestion", "Something else"];
const MESSAGE_MAX = 1000;

/**
 * Preview form: it checks the fields but does not send anything yet.
 * When the backend is ready, post to an API route that validates the input again and limits repeat requests.
 */
export default function ContactForm() {
  const [checked, setChecked] = useState(false);
  const [length, setLength] = useState(0);

  return (
    <form onSubmit={(e) => { e.preventDefault(); setChecked(true); }} onChange={() => setChecked(false)} className="mt-6 space-y-5">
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

      <div>
        <button type="submit" className="btn-main min-h-12 w-full px-8 sm:w-auto"><Icon name="mail" /> Send message</button>
        <p className="mt-3 text-muted">This is a preview. Messages are not sent yet.</p>
        <p role="status">
          {checked && <span className="enter mt-3 block rounded-lg border border-gold bg-[#fdf6e3] px-4 py-3 font-semibold text-[#5a4104]">The form is filled in correctly, but nothing was sent. Sending will start once the website goes live.</span>}
        </p>
      </div>
    </form>
  );
}
