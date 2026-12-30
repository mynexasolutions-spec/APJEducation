const IST = "Asia/Kolkata";

/** Today's date (YYYY-MM-DD) in Indian time. */
export const todayIST = () => new Date().toLocaleDateString("en-CA", { timeZone: IST });

const asDate = (d: string) => new Date(`${d}T00:00:00+05:30`);

export const longDate = (d: string) =>
  asDate(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: IST });

export const dateParts = (d: string) => ({
  day: asDate(d).toLocaleDateString("en-IN", { day: "numeric", timeZone: IST }),
  month: asDate(d).toLocaleDateString("en-IN", { month: "short", timeZone: IST }),
  year: d.slice(0, 4),
});

/** "Today", "Tomorrow" or "In 7 days". */
export function countdown(date: string, today: string) {
  const days = Math.round((asDate(date).getTime() - asDate(today).getTime()) / 86_400_000);
  if (days <= 0) return "Today";
  return days === 1 ? "Tomorrow" : `In ${days} days`;
}

export type FormStatus = "open" | "soon" | "closed" | "unannounced";

export function formStatus(form: { opens: string | null; closes: string | null }, today: string): FormStatus {
  if (!form.opens || !form.closes) return "unannounced";
  if (today < form.opens) return "soon";
  return today > form.closes ? "closed" : "open";
}
