export const card = "rounded-3xl bg-white shadow-[0_22px_44px_-38px_rgb(15_41_71/0.7)] ring-1 ring-inset ring-line";
const button = "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 font-semibold transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60";
export const primary = `${button} bg-linear-to-r from-[#e3b03c] to-[#f6da8a] text-navy-deep shadow-[0_12px_24px_-14px_rgb(140_98_10/0.9)] hover:brightness-105`;
export const quiet = `${button} bg-white text-navy ring-1 ring-inset ring-[#b5c7d8] hover:ring-navy`;
export const danger = `${button} bg-brick text-white hover:bg-brick-deep`;
/** Text button inside a card */
export const small = "inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2.5 font-semibold text-navy transition hover:bg-mist";
/** Square button with only an icon */
export const iconButton = "grid h-11 w-11 shrink-0 place-items-center rounded-xl text-navy transition hover:bg-mist";
export const tile = "grid shrink-0 place-items-center rounded-xl bg-[#e2edf6] text-navy";
export const goldTile = "grid shrink-0 place-items-center rounded-2xl bg-linear-to-br from-[#f6da8a] to-[#e0ab34] text-navy-deep shadow-[0_12px_20px_-12px_rgb(140_98_10/0.9)]";
/** Two or more choices side by side: the box, and one choice in it */
export const segments = "flex w-fit max-w-full flex-wrap gap-1 rounded-2xl bg-[#dde8f1] p-1";
export const segment = "flex min-h-10 items-center rounded-xl px-4 font-semibold text-[#3d4f69] transition hover:text-navy aria-[current=page]:bg-white aria-[current=page]:text-navy aria-[current=page]:shadow-sm aria-pressed:bg-white aria-pressed:text-navy aria-pressed:shadow-sm";

export const NO_CONNECTION = { ok: false, message: "Nothing was changed. Check your internet connection and try again." };

export function ago(date: string) {
  const minutes = Math.round((Date.now() - Date.parse(date)) / 60_000);
  const words = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"} ago`;
  if (minutes < 1) return "just now";
  if (minutes < 60) return words(minutes, "minute");
  if (minutes < 1440) return words(Math.round(minutes / 60), "hour");
  if (minutes < 43_200) return words(Math.round(minutes / 1440), "day");
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}
