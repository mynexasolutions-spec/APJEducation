"use client";

import { useState, type DragEvent, type ReactNode } from "react";
import Icon, { iconNames, type IconName } from "@/components/Icon";
import type { Field } from "@/lib/admin/config";
import FieldInput, { FieldError, type FieldProps } from "./FieldInput";
import { iconButton, quiet, small, tile } from "./ui";

const blank = (fields: Field[]) => Object.fromEntries(fields.map((f) => [f.name, f.initial ?? ""]));
const moved = <T,>(list: T[], from: number, to: number) => { const next = [...list]; next.splice(to, 0, ...next.splice(from, 1)); return next; };
const capital = (word: string) => word[0].toUpperCase() + word.slice(1);
let lastKey = 0;
const newKey = () => ++lastKey;

/** The items of a list with a steady key for each, so that moving one never mixes up its form. */
function useItems<T>({ value, onChange }: FieldProps) {
  const items = (Array.isArray(value) ? value : []) as T[];
  const [keys, setKeys] = useState(() => items.map(newKey));
  return {
    items, keys,
    change: (i: number, item: T) => onChange(items.map((old, n) => (n === i ? item : old))),
    move: (from: number, to: number) => { setKeys(moved(keys, from, to)); onChange(moved(items, from, to)); },
    remove: (i: number) => { setKeys(keys.filter((_, n) => n !== i)); onChange(items.filter((_, n) => n !== i)); },
    insert: (at: number, item: T) => { const key = newKey(); setKeys(keys.toSpliced(at, 0, key)); onChange(items.toSpliced(at, 0, item)); return key; },
  };
}

/** Drag and drop by the grip of a row. The number beside it does the same with a keyboard or on a phone. */
function useDrag(move: (from: number, to: number) => void) {
  const [drag, setDrag] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const end = () => { setDrag(null); setOver(null); };
  return {
    row: (i: number) => ({
      "data-row": "",
      "data-over": (drag !== null && over === i && drag !== i) || undefined,
      "data-dragging": drag === i || undefined,
      onDragOver: (e: DragEvent) => { if (drag !== null) { e.preventDefault(); setOver(i); } },
      onDrop: (e: DragEvent) => { if (drag !== null) { e.preventDefault(); if (drag !== i) move(drag, i); end(); } },
    }),
    grip: (i: number) => (
      <span
        draggable aria-hidden="true" title="Drag to move" onDragEnd={end}
        onDragStart={(e) => {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", "");
          e.dataTransfer.setDragImage(e.currentTarget.closest("[data-row]")!, 20, 20);
          setDrag(i);
        }}
        className="hidden shrink-0 cursor-grab text-[#6d7f96] hover:text-navy active:cursor-grabbing sm:block"
      ><Icon name="grip" className="h-6 w-6" /></span>
    ),
  };
}
const dragging = "transition data-dragging:opacity-40 data-over:ring-2 data-over:ring-navy";

const Place = ({ index, count, name, move }: { index: number; count: number; name: string; move: (from: number, to: number) => void }) => (
  <select aria-label={`Position of ${name}`} title="Change position" value={index} disabled={count < 2} onChange={(e) => move(index, Number(e.target.value))} className="field place">
    {Array.from({ length: count }, (_, i) => <option key={i} value={i}>{i + 1}</option>)}
  </select>
);

/** Name of the list with its Add button, then the items. */
function List({ field, path, errors, count, onAdd, children }: FieldProps & { count: number; onAdd: () => void; children: ReactNode }) {
  const full = count >= (field.max ?? 50);
  return (
    <fieldset>
      <legend className="float-left font-semibold leading-11">{field.label}{!field.required && <span className="font-normal text-muted"> (optional)</span>}</legend>
      <div className="mb-3 flex min-h-11 items-center justify-end">
        {full ? <span className="text-muted">{count} is the most that fits.</span> : <button type="button" onClick={onAdd} className={quiet}><Icon name="plus" /> Add {field.item}</button>}
      </div>
      {field.help && <p className="mb-3 text-muted">{field.help}</p>}
      {errors[path] && <div className="mb-3"><FieldError>{errors[path]}</FieldError></div>}
      <ol className="clear-both space-y-2.5">{children}</ol>
    </fieldset>
  );
}

export function StringsField(props: FieldProps) {
  const { field, path, errors } = props;
  const { items, keys, change, move, remove, insert } = useItems<string>(props);
  const drag = useDrag(move);
  const [added, setAdded] = useState(0);
  return (
    <List {...props} count={items.length} onAdd={() => setAdded(insert(items.length, ""))}>
      {items.map((item, i) => {
        const id = `${path}.${i}`, name = `${field.item} ${i + 1}`;
        return (
          <li key={keys[i]} {...drag.row(i)} className={`${dragging} rounded-xl`}>
            <div className="flex items-center gap-2">
              {drag.grip(i)}
              <Place index={i} count={items.length} name={name} move={move} />
              <input id={id} autoFocus={keys[i] === added} aria-label={capital(name)} aria-invalid={errors[id] ? true : undefined} value={String(item)} maxLength={300} onChange={(e) => change(i, e.target.value)} className="field min-w-0 flex-1" />
              <button type="button" onClick={() => remove(i)} aria-label={`Remove ${name}`} title="Remove" className={`${iconButton} !text-brick hover:!bg-[#fbeae3]`}><Icon name="close" /></button>
            </div>
            {errors[id] && <FieldError>{errors[id]}</FieldError>}
          </li>
        );
      })}
    </List>
  );
}

export function ListField(props: FieldProps) {
  const { field, path, errors, choices } = props;
  const { items, keys, change, move, remove, insert } = useItems<Record<string, unknown>>(props);
  const drag = useDrag(move);
  const [open, setOpen] = useState<number[]>([]);
  const [removing, setRemoving] = useState<number | null>(null);
  const add = (at: number, item: Record<string, unknown>) => { const key = insert(at, item); setOpen((all) => [...all, key]); };
  const fields = field.fields!;
  const nameField = fields.find((f) => f.type === "text")!.name;
  const iconField = fields.find((f) => f.type === "icon")?.name;

  return (
    <List {...props} count={items.length} onAdd={() => add(items.length, blank(fields))}>
      {items.map((item, i) => {
        const key = keys[i], id = `${path}.${i}`;
        const wrong = Object.keys(errors).some((k) => k.startsWith(`${id}.`));
        const shown = wrong || open.includes(key);
        const name = String(item[nameField] || `${capital(field.item!)} ${i + 1}`);
        return (
          <li key={key} {...drag.row(i)} className={`${dragging} rounded-2xl bg-white ring-inset ${wrong ? "ring-2 ring-brick" : shown ? "ring-1 ring-gold" : "ring-1 ring-line"}`}>
            <div className="flex items-center gap-2 p-2.5 sm:px-3">
              {drag.grip(i)}
              <Place index={i} count={items.length} name={`${field.item} ${i + 1}`} move={move} />
              <button type="button" aria-expanded={shown} onClick={() => setOpen(shown ? open.filter((k) => k !== key) : [...open, key])} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl px-1.5 text-left">
                {iconField && <span className={`${tile} h-10 w-10 max-sm:hidden`}><Icon name={iconNames.find((n) => n === item[iconField]) ?? ("help" as IconName)} /></span>}
                <span className="line-clamp-2 min-w-0 flex-1 break-words font-semibold leading-tight">{name}</span>
                <span className="shrink-0 px-1 font-semibold text-brick">{shown ? "Close" : "Edit"}</span>
              </button>
            </div>
            {shown && (
              <div className="space-y-5 border-t border-line px-4 py-5 sm:p-5">
                {fields.map((f) => <FieldInput key={f.name} field={f} path={`${id}.${f.name}`} errors={errors} choices={choices} value={item[f.name]} onChange={(v) => change(i, { ...item, [f.name]: v })} />)}
                <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  {items.length < (field.max ?? 50) && <button type="button" onClick={() => add(i + 1, structuredClone(item))} className={small}><Icon name="copy" /> Make a copy</button>}
                  {removing === key ? (
                    <span className="flex flex-wrap items-center gap-2 rounded-xl bg-[#fbeae3] py-1.5 pl-3.5 pr-1.5">
                      Remove this {field.item}?
                      <button type="button" autoFocus onClick={() => remove(i)} className="min-h-10 rounded-lg bg-brick px-3 font-semibold text-white">Yes, remove</button>
                      <button type="button" onClick={() => setRemoving(null)} className="min-h-10 rounded-lg px-3 font-semibold">Keep it</button>
                    </span>
                  ) : <button type="button" onClick={() => setRemoving(key)} className={`${small} !text-brick hover:!bg-[#fbeae3]`}><Icon name="trash" /> Remove</button>}
                </div>
              </div>
            )}
          </li>
        );
      })}
    </List>
  );
}
