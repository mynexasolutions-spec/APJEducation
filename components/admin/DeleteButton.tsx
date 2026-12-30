"use client";

import { useTransition } from "react";
import Icon from "@/components/Icon";
import type { Result } from "@/lib/admin/actions";
import { useUI } from "./AdminUI";
import { iconButton, NO_CONNECTION, small } from "./ui";

interface Props { name: string; action: () => Promise<Result>; done: string; onDone?: () => void; icon?: boolean }

/** Asks once more before anything is deleted for good. */
export default function DeleteButton({ name, action, done, onDone, icon }: Props) {
  const { ask, notify } = useUI();
  const [busy, start] = useTransition();
  const run = async () => {
    if (!(await ask({ title: `Delete ${name}?`, text: "This cannot be undone.", yes: "Delete", no: "Keep it", risky: true }))) return;
    start(async () => {
      const result = await action().catch(() => NO_CONNECTION);
      notify(result.ok ? done : result.message!, !result.ok);
      if (result.ok) onDone?.();
    });
  };
  return (
    <button type="button" disabled={busy} onClick={run} aria-label={`Delete ${name}`} title={icon ? "Delete" : undefined} className={`${icon ? iconButton : small} !text-brick hover:!bg-[#fbeae3] disabled:opacity-60`}>
      <Icon name={busy ? "spinner" : "trash"} className={`h-5 w-5 ${busy ? "spin" : ""}`} /> {!icon && "Delete"}
    </button>
  );
}
