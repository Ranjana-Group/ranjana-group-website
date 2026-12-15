"use client";

import { FileText } from "lucide-react";
import { usePathname } from "next/navigation";

import { useEnquiryDialog } from "@/components/enquiry/EnquiryDialog";
import { whatsapp, whatsappUrl } from "@/config/site";

/** WhatsApp glyph (Lucide has no brand icons). */
function WhatsAppIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.97 1-3.62-.24-.37a9.78 9.78 0 0 1-1.5-5.21c0-5.41 4.41-9.82 9.83-9.82 2.63 0 5.1 1.03 6.95 2.88a9.76 9.76 0 0 1 2.87 6.95c0 5.42-4.41 9.8-9.82 9.8Zm8.36-18.17A11.75 11.75 0 0 0 12.05.17C5.53.17.23 5.47.22 11.98c0 2.08.54 4.11 1.58 5.9L.12 24l6.27-1.64a11.8 11.8 0 0 0 5.65 1.44h.01c6.51 0 11.81-5.3 11.82-11.81 0-3.16-1.23-6.13-3.46-8.36Z" />
    </svg>
  );
}

/**
 * Bottom-right floating actions (FloatingActionsLayer): "Enquiry Now"
 * (quote + product preselected on a product page) and WhatsApp chat.
 * Stacked vertically below 360 px.
 */
export function FloatingActions() {
  const pathname = usePathname();
  const open = useEnquiryDialog();
  const productSlug = /^\/products\/([a-z0-9-]+)$/.exec(pathname)?.[1];

  return (
    <div className="pointer-events-none fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-3 min-[360px]:flex-row min-[360px]:items-center">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() =>
          open(productSlug ? { type: "quote", productSlug } : { type: "general" })
        }
        className="btn btn-primary pointer-events-auto h-12 rounded-full px-4 shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
      >
        <FileText aria-hidden size={20} />
        Enquiry Now
      </button>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsapp.tooltip}
        title={whatsapp.tooltip}
        className="pointer-events-auto grid size-[52px] place-items-center rounded-full border-2 border-white/20 bg-primary text-white shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-colors hover:bg-secondary"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
