"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Icon from "@/components/Icon";
import { iconButton } from "./ui";

interface Props { title: string; about?: string; onClose: () => void; side?: boolean; width?: string; footer?: ReactNode; children: ReactNode }

/** A window over the page. It is open for as long as it is on the page. The browser keeps the focus inside. */
export default function Dialog({ title, about, onClose, side, width = "42rem", footer, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    // Without this the browser starts at the Close button.
    dialog.querySelector<HTMLElement>("[data-start]")?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return; // closing a file chooser inside also sends this event
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className={`bg-transparent p-0 ${side ? "side" : "rounded-3xl"}`}
      style={{ width: `min(${width}, ${side ? "100vw" : "calc(100vw - 1.5rem)"})` }}
    >
      <div className={`flex flex-col overflow-hidden bg-[#f8fbfd] ${side ? "h-dvh" : "max-h-[calc(100dvh-1.5rem)] rounded-3xl"}`}>
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line bg-white px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 className="break-words text-xl font-bold text-navy">{title}</h2>
            {about && <p className="mt-0.5 leading-snug text-muted">{about}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className={`${iconButton} -mr-2 -mt-1`}><Icon name="close" className="h-6 w-6" /></button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">{children}</div>
        {footer && <div className="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-line bg-white px-5 py-4 sm:px-6">{footer}</div>}
      </div>
    </dialog>
  );
}
