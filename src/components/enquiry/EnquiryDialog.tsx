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

import { productInterestFromSlug, type RequestType } from "@/lib/enquiry";

import { EnquiryForm } from "./EnquiryForm";

type OpenOptions = { type?: RequestType; productSlug?: string };
const EnquiryDialogContext = createContext<(o?: OpenOptions) => void>(() => {});

/** Opens the site-wide enquiry dialog (showEnquiryDialog). */
export const useEnquiryDialog = () => useContext(EnquiryDialogContext);

/**
 * Hosts one enquiry dialog for the whole site. Uses the native <dialog>
 * element: focus is trapped, Escape closes it, and focus returns to the
 * button that opened it.
 */
export function EnquiryDialogProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [options, setOptions] = useState<(OpenOptions & { key: number }) | null>(null);

  const open = useCallback((o: OpenOptions = {}) => {
    setOptions({ ...o, key: Date.now() });
  }, []);

  useEffect(() => {
    if (options && !ref.current?.open) ref.current?.showModal();
  }, [options]);

  const close = useCallback(() => ref.current?.close(), []);

  return (
    <EnquiryDialogContext.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        aria-labelledby="enquiry-dialog-title"
        onClose={() => setOptions(null)}
        onClick={(e) => {
          // Click on the backdrop (outside the panel) closes the dialog.
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[640px] overflow-y-auto rounded-lg bg-white p-0 shadow-menu"
      >
        {options ? (
          <div className="relative p-5 tablet:p-8">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              title="Close"
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-sm text-ink hover:bg-primary/5"
            >
              <X aria-hidden size={22} />
            </button>
            <h2 id="enquiry-dialog-title" className="h4 pr-10">
              Enquiry Now
            </h2>
            <p className="mt-2 mb-6 text-body">
              Tell us about your requirements. Our team will get back to you shortly.
            </p>
            <EnquiryForm
              key={options.key}
              showHeading={false}
              initialType={options.type ?? "general"}
              initialProduct={productInterestFromSlug(options.productSlug)}
              onClose={close}
            />
          </div>
        ) : null}
      </dialog>
    </EnquiryDialogContext.Provider>
  );
}

/** Button that opens the enquiry dialog. */
export function EnquiryButton({
  type,
  productSlug,
  className,
  children,
  ariaLabel,
}: OpenOptions & { className?: string; children: ReactNode; ariaLabel?: string }) {
  const open = useEnquiryDialog();
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      onClick={() => open({ type, productSlug })}
    >
      {children}
    </button>
  );
}
