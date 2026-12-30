"use client";

import { useActionState, useEffect } from "react";
import { changePassword } from "@/lib/admin/actions";
import { useUI } from "./AdminUI";
import PasswordInput from "./PasswordInput";
import { card, primary } from "./ui";

export default function PasswordForm({ email }: { email: string }) {
  const { notify } = useUI();
  const [result, action, pending] = useActionState(changePassword, { ok: true });
  useEffect(() => { if (result.message) notify(result.message, !result.ok); }, [result, notify]);
  return (
    <form action={action} className={`${card} space-y-5 p-5 sm:p-7`}>
      <input type="text" name="username" value={email} autoComplete="username" readOnly hidden />
      <PasswordInput label="Current password" name="current" maxLength={200} autoComplete="current-password" />
      <PasswordInput label="New password" hint="at least 8 characters" name="next" minLength={8} maxLength={72} autoComplete="new-password" />
      <PasswordInput label="New password again" name="again" minLength={8} maxLength={72} autoComplete="new-password" />
      <button type="submit" disabled={pending} className={primary}>{pending ? "Saving…" : "Change password"}</button>
    </form>
  );
}
