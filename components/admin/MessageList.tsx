"use client";

import { useTransition } from "react";
import Icon from "@/components/Icon";
import { deleteMessage, setMessageStatus } from "@/lib/admin/actions";
import { useUI } from "./AdminUI";
import DeleteButton from "./DeleteButton";
import { card, NO_CONNECTION, primary, quiet, tile } from "./ui";

interface Message { id: string; topic: string; name: string; email: string; exam: string | null; message: string; status: string; created_at: string }
const when = (d: string) => new Date(d).toLocaleString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const next: Record<string, [string, string][]> = { new: [["read", "Mark as read"], ["done", "Mark as done"]], read: [["done", "Mark as done"], ["new", "Mark as new"]], done: [["new", "Mark as new"]] };

export default function MessageList({ messages }: { messages: Message[] }) {
  const { notify } = useUI();
  const [busy, start] = useTransition();
  const move = (id: string, status: string) => start(async () => {
    const result = await setMessageStatus(id, status).catch(() => NO_CONNECTION);
    notify(result.ok ? `Marked as ${status}.` : result.message!, !result.ok);
  });

  if (messages.length === 0) {
    return (
      <div className={`${card} grid justify-items-center gap-3 px-6 py-12 text-center`}>
        <span className={`${tile} h-14 w-14`}><Icon name="mail" className="h-7 w-7" /></span>
        <p className="text-lg font-semibold">No messages here.</p>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {messages.map((m, i) => (
        <article key={m.id} style={{ "--i": Math.min(i, 8) } as React.CSSProperties} className={`appear ${card} p-5 sm:p-6 ${m.status === "new" ? "!ring-2 !ring-gold" : ""}`}>
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className={`${tile} h-12 w-12 !rounded-full text-xl font-bold uppercase max-sm:hidden`}>{m.name[0]}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h2 className="break-words text-xl font-bold text-navy">{m.name} {m.status === "new" && <span className="ml-1 rounded-full bg-[#fbeecb] px-2.5 py-0.5 align-middle font-sans text-base font-semibold text-[#5a4104]">New</span>}</h2>
                <time dateTime={m.created_at} className="text-muted">{when(m.created_at)}</time>
              </div>
              <p className="break-words text-muted">{[m.email, m.topic, m.exam].filter(Boolean).join(" · ")}</p>
              <p className="mt-3 max-w-3xl whitespace-pre-line break-words">{m.message}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a href={`mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: ${m.topic}`)}`} className={primary}><Icon name="mail" /> Reply</a>
                {next[m.status].map(([status, label]) => <button key={status} type="button" disabled={busy} onClick={() => move(m.id, status)} className={quiet}>{label}</button>)}
                <DeleteButton name={`the message from ${m.name}`} action={() => deleteMessage(m.id)} done="Message deleted." />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
