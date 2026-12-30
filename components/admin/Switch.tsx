interface Props { checked: boolean; onChange: (on: boolean) => void; label: string; text?: string; disabled?: boolean }

export const track = "relative h-7 w-12 shrink-0 rounded-full bg-[#7f95ad] transition-colors after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-navy peer-checked:after:translate-x-5 peer-checked:after:bg-[#f3cf74] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy";

/** On and off switch. `text` is shown beside it, `label` is read aloud. */
export default function Switch({ checked, onChange, label, text, disabled }: Props) {
  return (
    <label className={`flex min-h-11 items-center gap-2 px-1 ${disabled ? "opacity-60" : "cursor-pointer"}`}>
      <input type="checkbox" role="switch" aria-label={label} checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden="true" className={track} />
      {text && <span aria-hidden="true" className="w-14 font-semibold">{text}</span>}
    </label>
  );
}
