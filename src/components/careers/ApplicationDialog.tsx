"use client";

import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { JobOpening } from "@/data/careers";

import { ApplicationForm } from "./ApplicationForm";

type Open = (job?: JobOpening) => void;
const Ctx = createContext<Open | null>(null);

/** Hosts the careers application dialog for the Career pages. */
export function ApplicationDialogProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ job?: JobOpening; key: number } | null>(null);
  const open = useCallback<Open>((job) => setState({ job, key: Date.now() }), []);
  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    if (state && !ref.current?.open) ref.current?.showModal();
  }, [state]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        aria-label="Application form"
        onClose={() => setState(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 backdrop:bg-black/60 tablet:m-auto tablet:h-auto tablet:max-h-[90dvh] tablet:max-w-[720px] tablet:rounded-lg"
      >
        {state ? (
          <div className="relative p-5 tablet:p-8">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-3 right-3 grid size-11 place-items-center rounded-full text-muted hover:bg-surface-muted hover:text-ink"
            >
              <X aria-hidden size={22} />
            </button>
            <ApplicationForm key={state.key} job={state.job} onClose={close} />
          </div>
        ) : null}
      </dialog>
    </Ctx.Provider>
  );
}

export function useApplicationDialog() {
  const open = useContext(Ctx);
  if (!open) throw new Error("useApplicationDialog needs ApplicationDialogProvider");
  return open;
}

export function ApplyButton({
  job,
  className,
  children,
}: {
  job?: JobOpening;
  className?: string;
  children: ReactNode;
}) {
  const open = useApplicationDialog();
  return (
    <button type="button" className={className} onClick={() => open(job)}>
      {children}
    </button>
  );
}
