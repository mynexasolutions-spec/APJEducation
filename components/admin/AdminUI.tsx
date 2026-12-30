"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ComponentProps } from "react";
import Link, { useLinkStatus } from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import Dialog from "./Dialog";
import { danger, primary, quiet } from "./ui";

interface Question { title: string; text: string; yes: string; no?: string; risky?: boolean }
interface UI {
  /** Shows a short message at the top of the screen. */
  notify: (message: string, bad?: boolean) => void;
  /** Asks before something that cannot be taken back. */
  ask: (question: Question) => Promise<boolean>;
  setUnsaved: (unsaved: boolean) => void;
  /** True when it is fine to leave the page: nothing is unsaved, or the admin agreed to lose it. */
  mayLeave: () => Promise<boolean>;
  hasUnsaved: () => boolean;
}

const UIContext = createContext<UI | null>(null);
export const useUI = () => useContext(UIContext)!;

const LEAVE: Question = { title: "Leave without saving?", text: "Your changes on this page are not saved yet. They will be lost.", yes: "Leave without saving", no: "Stay here", risky: true };

/** Messages, "are you sure" questions and the memory of unsaved work, for the whole dashboard. */
export default function AdminUI({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<{ message: string; bad: boolean; id: number } | null>(null);
  const [question, setQuestion] = useState<(Question & { resolve: (yes: boolean) => void }) | null>(null);
  const unsaved = useRef(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toast.bad ? 8000 : 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((message: string, bad = false) => setToast({ message, bad, id: Date.now() }), []);
  const ask = useCallback((q: Question) => new Promise<boolean>((resolve) => setQuestion({ ...q, resolve })), []);
  const value = useMemo<UI>(() => ({
    notify, ask,
    setUnsaved: (v) => { unsaved.current = v; },
    hasUnsaved: () => unsaved.current,
    mayLeave: async () => {
      if (unsaved.current && !(await ask(LEAVE))) return false;
      unsaved.current = false;
      return true;
    },
  }), [notify, ask]);
  const answer = (yes: boolean) => {
    question!.resolve(yes);
    setQuestion(null);
  };

  return (
    <UIContext.Provider value={value}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        {toast && (
          <p key={toast.id} className={`appear pointer-events-auto flex max-w-lg items-start gap-3 rounded-2xl px-5 py-3.5 font-semibold leading-snug text-white shadow-[0_24px_50px_-20px_rgb(15_41_71/0.9)] ${toast.bad ? "bg-brick-deep" : "bg-navy-deep"}`}>
            <Icon name={toast.bad ? "alert" : "check"} className={`mt-0.5 h-5 w-5 ${toast.bad ? "" : "text-[#f3cf74]"}`} />
            <span className="min-w-0 break-words">{toast.message}</span>
          </p>
        )}
      </div>
      {question && (
        <Dialog title={question.title} width="28rem" onClose={() => answer(false)} footer={
          <>
            <button type="button" onClick={() => answer(false)} className={quiet}>{question.no ?? "Cancel"}</button>
            <button type="button" onClick={() => answer(true)} className={question.risky ? danger : primary}>{question.yes}</button>
          </>
        }>
          <p className="px-5 py-5 sm:px-6">{question.text}</p>
        </Dialog>
      )}
    </UIContext.Provider>
  );
}

/** Shows the loading bar of admin.css while the page behind this link is on its way. */
function Loading() {
  const { pending } = useLinkStatus();
  useEffect(() => {
    if (!pending) return;
    document.documentElement.dataset.loading = "";
    return () => { delete document.documentElement.dataset.loading; };
  }, [pending]);
  return null;
}

/** A link inside the dashboard. Asks first when there is unsaved work on the page. */
export function GuardLink({ href, onLeave, children, ...props }: Omit<ComponentProps<typeof Link>, "href" | "prefetch" | "onNavigate"> & { href: string; onLeave?: () => void }) {
  const { hasUnsaved, mayLeave } = useUI();
  const router = useRouter();
  return (
    // Pages are not loaded ahead: each one reads the database, and there are many links on screen.
    <Link href={href} prefetch={false} {...props} onNavigate={async (e) => {
      if (!hasUnsaved()) return onLeave?.();
      e.preventDefault();
      if (!(await mayLeave())) return;
      onLeave?.();
      router.push(href);
    }}>
      {children}
      <Loading />
    </Link>
  );
}
