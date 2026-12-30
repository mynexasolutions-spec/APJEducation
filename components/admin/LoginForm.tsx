"use client";

import { useActionState } from "react";
import Icon from "@/components/Icon";
import { signIn } from "@/lib/admin/actions";
import PasswordInput from "./PasswordInput";
import { primary } from "./ui";

export default function LoginForm() {
  const [result, action, pending] = useActionState(signIn, { ok: true });
  return (
    <form action={action} className="mt-7 space-y-5 text-left">
      <label className="block font-semibold">Email<input name="email" type="email" required maxLength={120} autoComplete="username" className="field mt-1.5 min-h-13 text-lg" /></label>
      <PasswordInput label="Password" name="password" maxLength={200} autoComplete="current-password" />
      {/* Always on the page, so that screen readers notice when the message arrives. */}
      <div role="status">
        {!pending && result.message && <p className="flex items-start gap-2 rounded-xl bg-[#fbeae3] px-4 py-3 font-semibold leading-snug text-brick-deep"><Icon name="alert" className="mt-0.5 h-5 w-5" /> {result.message}</p>}
      </div>
      <button type="submit" disabled={pending} className={`${primary} min-h-13 w-full text-lg`}>{pending ? <><Icon name="spinner" className="spin h-5 w-5" /> Checking…</> : "Log in"}</button>
    </form>
  );
}
