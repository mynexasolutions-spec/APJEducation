"use client";

import Icon, { iconNames } from "@/components/Icon";
import type { Field } from "@/lib/admin/config";
import FileField from "./FileField";
import { ListField, StringsField } from "./ListField";
import { track } from "./Switch";
import { tile } from "./ui";

export type Choices = Record<string, { value: string; label: string }[]>;
export interface FieldProps {
  field: Field;
  value: unknown;
  /** Place of this value in the form, such as "stages.0.name". Also its id and the key of its error. */
  path: string;
  errors: Record<string, string>;
  choices: Choices;
  onChange: (value: unknown, sizeKb?: number) => void;
}

// Icons that suit content. The rest belong to buttons.
const iconWords: Record<string, string> = { paper: "Paper", book: "Book", form: "Form", calendar: "Calendar", bell: "Bell", cap: "Graduation cap", phone: "Phone", mail: "Envelope", pin: "Map pin", clock: "Clock", home: "House", info: "Information", help: "Question mark", image: "Picture", check: "Tick", search: "Magnifying glass", download: "Download" };
const icons = iconNames.filter((n) => n in iconWords);

export const FieldError = ({ id, children }: { id?: string; children: string }) => (
  <p id={id} data-error="" className="mt-1.5 flex items-start gap-1.5 font-semibold leading-snug text-brick-deep"><Icon name="alert" className="mt-0.5 h-5 w-5" /> {children}</p>
);

export default function FieldInput(props: FieldProps) {
  const { field, value, path, errors, choices, onChange } = props;
  if (field.type === "strings") return <StringsField {...props} />;
  if (field.type === "list") return <ListField {...props} />;

  const error = errors[path];
  const notes = [field.help && `${path}-help`, error && `${path}-error`].filter(Boolean).join(" ") || undefined;
  const common = { id: path, "aria-invalid": error ? true : undefined, "aria-describedby": notes, className: "field" };
  const text = String(value ?? "");

  if (field.type === "toggle") {
    return (
      <label className="flex cursor-pointer items-center gap-4 rounded-2xl bg-[#f5f9fc] px-4 py-3 ring-1 ring-inset ring-line">
        <span className="min-w-0 flex-1"><span className="font-semibold">{field.label}</span>{field.help && <span id={`${path}-help`} className="block leading-snug text-muted">{field.help}</span>}</span>
        <input id={path} type="checkbox" role="switch" aria-label={field.label} aria-describedby={notes} checked={value === true} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
        <span aria-hidden="true" className={track} />
      </label>
    );
  }

  const options = field.type === "exam" || field.type === "topic" ? choices[field.type] ?? [] : field.type === "icon" ? icons.map((n) => ({ value: n, label: iconWords[n] })) : field.options;
  const left = field.max && ["text", "textarea"].includes(field.type) && text.length > field.max * 0.85 ? field.max - text.length : null;
  const select = options && (
    <select {...common} value={text} onChange={(e) => onChange(e.target.value)}>
      {!options.some((o) => o.value === "") && (!field.required || !text) && field.type !== "icon" && <option value="">{field.required ? "Choose one" : "None"}</option>}
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={path} className="font-semibold">{field.label}{!field.required && !["icon", "select"].includes(field.type) && <span className="font-normal text-muted"> (optional)</span>}</label>
        {left !== null && <span className="shrink-0 tabular-nums text-muted">{left} left</span>}
      </div>
      {field.type === "image" || field.type === "pdf" ? (
        <FileField id={path} kind={field.type} value={text} invalid={!!error} describedBy={notes} onChange={onChange} />
      ) : field.type === "textarea" ? (
        <textarea {...common} value={text} maxLength={field.max} rows={3} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === "icon" ? (
        <div className="flex items-center gap-2.5"><span className={`${tile} h-11 w-11`}><Icon name={icons.find((n) => n === text) ?? "help"} className="h-6 w-6" /></span>{select}</div>
      ) : select ? select : (
        <input
          {...common}
          type={field.type === "date" ? "date" : field.type === "number" ? "number" : field.type === "url" ? "url" : "text"}
          value={text}
          maxLength={field.type === "text" ? field.max : 500}
          min={field.min}
          max={field.type === "number" ? field.max : undefined}
          placeholder={field.type === "url" ? "https://" : undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {/* Under the box, so two boxes side by side start on the same line. */}
      {field.help && <p id={`${path}-help`} className="mt-1.5 leading-snug text-muted">{field.help}</p>}
      {error && <FieldError id={`${path}-error`}>{error}</FieldError>}
    </div>
  );
}
