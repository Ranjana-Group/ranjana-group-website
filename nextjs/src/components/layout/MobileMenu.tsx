"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { useEnquiryDialog } from "@/components/enquiry/EnquiryDialog";
import { drawerNav, isLinkActive, legalNav } from "@/config/routes";
import { verifiedSocialLinks } from "@/config/site";
import { cn } from "@/lib/cn";

import { BrandWordmark } from "./BrandWordmark";

/**
 * Navigation drawer for tablet and mobile (MobileNavDrawer). A modal
 * <dialog> slides in from the right; Escape or the backdrop closes it.
 */
export function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const openEnquiry = useEnquiryDialog();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Close when the route changes (a link was followed).
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Site navigation"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[88vw] max-w-[340px] bg-primary p-0 text-white open:animate-[slide-in_200ms_ease-out] backdrop:bg-primary-dark/55"
    >
      <div className="flex min-h-full flex-col px-6 pt-2 pb-6">
        <div className="flex h-14 items-center">
          <BrandWordmark compact onNavigate={onClose} />
          <div className="flex-1" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-sm text-white hover:bg-white/10"
          >
            <X aria-hidden size={24} />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-4 border-t border-white/8">
          <ul>
            {drawerNav.map((link) => {
              const active = isLinkActive(link.path, pathname);
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-[52px] items-center border-b border-white/8 py-2 text-base font-medium hover:bg-white/4",
                      active ? "text-accent" : "text-white/88 hover:text-white",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            onClose();
            openEnquiry({ type: "quote" });
          }}
          className="btn btn-primary mt-6 w-full"
        >
          Enquiry Now
        </button>
        <div className="mt-6 flex flex-wrap gap-x-4">
          {legalNav.map((l) => (
            <Link
              key={l.path}
              href={l.path}
              onClick={onClose}
              className="flex min-h-10 items-center text-[13px] text-on-primary-muted hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>
        {verifiedSocialLinks.length > 0 ? (
          <div className="mt-4">
            <p className="text-sm font-semibold">Follow us</p>
            <ul className="mt-2 flex gap-3">
              {verifiedSocialLinks.map((s) => (
                <li key={s.platform}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-on-primary-muted hover:text-white">
                    {s.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
