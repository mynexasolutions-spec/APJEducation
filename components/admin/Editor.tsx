"use client";

import { useEffect, useEffectEvent, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Icon, { type IconName } from "@/components/Icon";
import { deleteItem, saveItem, savePage, type Result } from "@/lib/admin/actions";
import { sectionsOf, wordsIn, type Field, type Section } from "@/lib/admin/config";
import { useUI } from "./AdminUI";
import DeleteButton from "./DeleteButton";
import FieldInput, { type Choices } from "./FieldInput";
import PageTitle from "./PageTitle";
import Preview from "./Preview";
import { card, NO_CONNECTION, primary, quiet, small } from "./ui";

interface Props {
  target: { collection: string; id: string | null; singular: string } | { page: string };
  title: string;
  text?: string;
  back: { href: string; label: string };
  icon: IconName;
  fields: Field[];
  values: Record<string, unknown>;
  choices: Choices;
  /** Address on the website where the result can be seen. */
  view?: string;
}

export default function Editor({ target, title, text, back, icon, fields, values: start, choices, view }: Props) {
  const router = useRouter();
  const { ask, notify, setUnsaved } = useUI();
  const isPage = "page" in target;
  const isNew = !isPage && !target.id;
  const [values, setValues] = useState(start);
  const [saved, setSaved] = useState(start);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState(false);
  const [round, setRound] = useState(0); // a new number builds the fields again, after "Undo"
  const [saving, startSaving] = useTransition();
  const form = useRef<HTMLFormElement>(null);

  // A new entry shows all its parts below each other, so nothing that must be filled in is out of sight.
  const sections = sectionsOf({ title: isPage ? title : "Details", icon, fields });
  const wanted = useSearchParams().get("s");
  const current = sections.find((s) => s.key === wanted) ?? sections[0];
  const tabs = !isNew && sections.length > 1;
  const isChanged = (s: Section) => s.fields.some((f) => JSON.stringify(values[f.name]) !== JSON.stringify(saved[f.name]));
  const hasError = (s: Section) => s.fields.some((f) => Object.keys(errors).some((path) => path.split(".")[0] === f.name));
  const changed = sections.filter(isChanged);
  const dirty = changed.length > 0;

  useEffect(() => {
    setUnsaved(dirty);
    if (!dirty) return;
    const leave = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", leave);
    return () => { window.removeEventListener("beforeunload", leave); setUnsaved(false); };
  }, [dirty, setUnsaved]);

  const show = (key: string) => {
    // From far down a long section, start the next one at its top.
    if (form.current!.getBoundingClientRect().top < 0) form.current!.scrollIntoView({ block: "start", behavior: "instant" });
    window.history.replaceState(null, "", `?s=${key}`);
  };

  const set = (field: Field, value: unknown, sizeKb?: number) => {
    setValues((old) => ({ ...old, [field.name]: value, ...(field.type === "pdf" && field.from && sizeKb ? { [field.from]: sizeKb } : {}) }));
    if (hasError({ fields: [field] } as Section)) setErrors((old) => Object.fromEntries(Object.entries(old).filter(([path]) => path.split(".")[0] !== field.name)));
  };

  const save = () => startSaving(async () => {
    const answer: Result = await (isPage ? savePage(target.page, values) : saveItem(target.collection, target.id, values)).catch(() => NO_CONNECTION);
    if (answer.ok) {
      setErrors({});
      setSaved(values); // what was typed while saving stays marked as not saved
      setUnsaved(false);
      notify(isNew ? `Added.${values.published === false ? " It is hidden for now." : " It is on the website now."}` : "Saved. The website is updated.");
      if (isNew) router.replace(`/admin/${target.collection}/${answer.id}`);
      else router.refresh();
      return;
    }
    notify(answer.message ?? "Please correct the marked fields.", true);
    if (!answer.errors) return;
    setErrors(answer.errors);
    const wrong = (s: Section) => s.fields.some((f) => Object.keys(answer.errors!).some((path) => path.split(".")[0] === f.name));
    if (tabs && !wrong(current)) show(sections.find(wrong)?.key ?? current.key);
    setTimeout(() => {
      const box = form.current?.querySelector<HTMLElement>("[aria-invalid=true]");
      box?.focus({ preventScroll: true });
      (box ?? form.current?.querySelector("[data-error]"))?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 80);
  });

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "s") return;
    e.preventDefault();
    if (dirty && !saving) save();
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  const undo = async () => {
    if (!(await ask({ title: "Undo your changes?", text: "Everything you changed here since the last save goes back to how it was.", yes: "Undo changes", no: "Keep editing", risky: true }))) return;
    setValues(saved);
    setErrors({});
    setRound(round + 1);
  };

  const canPreview = view?.startsWith("/") && !/\.pdf$/i.test(view);
  const seeIt = <><Icon name="eye" /> {canPreview ? "See this on the website" : "Open the PDF"}</>;

  return (
    <>
      <PageTitle title={title} text={text} back={back}>
        {view && (canPreview ? <button type="button" onClick={() => setPreview(true)} className={quiet}>{seeIt}</button> : <a href={view} target="_blank" rel="noopener" className={quiet}>{seeIt}</a>)}
      </PageTitle>

      {/* Phones and tablets: stays under the top bar, so the next section is always one tap away. */}
      {tabs && (
        <label className="sticky top-16 z-20 -mx-4 -mt-2 mb-3 flex items-center gap-3 bg-[#f1f6fa]/95 px-4 py-2.5 font-semibold backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
          Section
          <select value={current.key} onChange={(e) => show(e.target.value)} className="field flex-1">
            {sections.map((s) => <option key={s.key} value={s.key}>{s.title}{hasError(s) ? " (needs fixing)" : isChanged(s) ? " (not saved)" : ""}</option>)}
          </select>
        </label>
      )}

      <div className={tabs ? "grid items-start gap-6 lg:grid-cols-[15.5rem_minmax(0,1fr)]" : isPage ? "" : "max-w-4xl"}>
        {tabs && (
          <nav aria-label="Sections" className="sticky top-6 hidden lg:block">
            <ul className="space-y-1">
              {sections.map((s) => (
                <li key={s.key}>
                  <button type="button" aria-current={s === current ? "true" : undefined} onClick={() => show(s.key)} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left font-semibold leading-tight text-[#43536d] transition hover:bg-[#e2edf6] hover:text-navy aria-[current=true]:bg-white aria-[current=true]:text-navy aria-[current=true]:shadow-[0_14px_30px_-22px_rgb(15_41_71/0.9)] aria-[current=true]:ring-1 aria-[current=true]:ring-inset aria-[current=true]:ring-gold">
                    <Icon name={s.icon} className="h-5 w-5 text-brick" />
                    <span className="min-w-0 flex-1">{s.title}</span>
                    {(hasError(s) || isChanged(s)) && <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${hasError(s) ? "bg-brick" : "bg-gold"}`}><span className="sr-only">{hasError(s) ? "Needs fixing" : "Not saved yet"}</span></span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <form ref={form} noValidate onSubmit={(e) => { e.preventDefault(); if ((dirty || isNew) && !saving) save(); }} className="min-w-0 scroll-mt-36 space-y-5 lg:scroll-mt-6">
          {(tabs ? [current] : sections).map((s) => (
            <section key={`${s.key}${round}`} aria-label={s.title} className={`${card} appear`}>
              {(tabs || sections.length > 1) && <h2 className="border-b border-line px-4 py-4 text-2xl font-bold text-navy sm:px-7">{s.title}</h2>}
              <div className="@container px-4 py-6 sm:px-7 sm:py-7">
                <div className="grid items-start gap-x-5 gap-y-6 @lg:grid-cols-2">
                  {s.fields.map((f) => (
                    <div key={f.name} className={f.half ? "" : "@lg:col-span-2"}>
                      <FieldInput field={f} path={f.name} value={values[f.name]} errors={errors} choices={choices} onChange={(v, sizeKb) => set(f, v, sizeKb)} />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
          <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3 px-1">
            {isPage && <p className="max-w-3xl text-muted">These words are filled in for you: <b>{"{site}"}</b> website name, <b>{"{exams}"}</b>, <b>{"{papers}"}</b> and <b>{"{booklets}"}</b> how many there are, <b>{"{examNames}"}</b> their names.</p>}
            {!isPage && target.id && <DeleteButton name={`this ${target.singular}`} action={() => deleteItem(target.collection, target.id!)} done="Deleted." onDone={() => { setUnsaved(false); router.replace(`/admin/${target.collection}`); }} />}
          </div>

          {(dirty || isNew) && (
            <div className="fixed inset-x-0 bottom-0 z-20 px-3 pb-3 sm:pb-5 lg:pl-68">
              <div className="appear mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-3 gap-y-2.5 rounded-2xl bg-[#fff6df] p-3 shadow-[0_24px_50px_-18px_rgb(15_41_71/0.7)] ring-2 ring-inset ring-gold sm:pl-5">
                <p className="flex min-w-0 items-center gap-2.5 font-semibold max-sm:w-full max-sm:px-1"><span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-brick" /><span className="truncate">{isNew ? `New ${target.singular}, not saved yet` : `Not saved: ${changed.length > 1 ? `${changed.length} sections` : tabs ? changed[0]?.title : title}`}</span></p>
                <div className="flex gap-2 max-sm:w-full">
                  {!isNew && <button type="button" disabled={saving} onClick={undo} className={`${small} min-h-11 px-4 max-sm:bg-white`}>Undo</button>}
                  <button type="submit" disabled={saving} className={`${primary} max-sm:flex-1`}><Icon name={saving ? "spinner" : "save"} className={`h-5 w-5 ${saving ? "spin" : ""}`} /> {saving ? "Saving…" : isNew ? `Save ${target.singular}` : "Save changes"}</button>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>

      {preview && <Preview title={tabs ? current.title : title} path={view!} unsaved={dirty} onClose={() => setPreview(false)} words={(tabs ? current : sections[0]).fields.map((f) => wordsIn(saved[f.name])).flat().filter((w) => w.length > 2 && !w.includes("{"))} />}
    </>
  );
}
