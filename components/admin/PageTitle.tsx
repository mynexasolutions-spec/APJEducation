import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import { GuardLink } from "./AdminUI";

interface Props { title: string; text?: string; back?: { href: string; label: string }; children?: ReactNode }

export default function PageTitle({ title, text, back, children }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {back && <p className="mb-1"><GuardLink href={back.href} className="-ml-1 inline-flex min-h-9 items-center gap-1 font-semibold text-brick underline-offset-4 hover:underline"><Icon name="up" className="h-5 w-5 -rotate-90" /> {back.label}</GuardLink></p>}
        <h1 className="break-words text-3xl font-extrabold text-navy sm:text-4xl">{title}</h1>
        {text && <p className="mt-1.5 max-w-2xl text-lg leading-snug text-muted">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </div>
  );
}
