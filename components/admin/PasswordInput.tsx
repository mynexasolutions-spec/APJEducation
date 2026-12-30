"use client";

import { useState, type ComponentProps } from "react";
import Icon from "@/components/Icon";
import { iconButton } from "./ui";

/** Password box with a button that shows what was typed. */
export default function PasswordInput({ label, hint, ...input }: ComponentProps<"input"> & { label: string; hint?: string }) {
  const [visible, setVisible] = useState(false);
  const word = `${visible ? "Hide" : "Show"} ${label.toLowerCase()}`;
  return (
    <div className="relative">
      <label className="block font-semibold">
        {label}{hint && <span className="font-normal text-muted"> ({hint})</span>}
        <input {...input} type={visible ? "text" : "password"} required className="field mt-1.5 min-h-13 pr-14 text-lg" />
      </label>
      <button type="button" aria-label={word} title={word} onClick={() => setVisible(!visible)} className={`${iconButton} absolute bottom-1 right-1`}><Icon name={visible ? "eye-off" : "eye"} className="h-6 w-6" /></button>
    </div>
  );
}
