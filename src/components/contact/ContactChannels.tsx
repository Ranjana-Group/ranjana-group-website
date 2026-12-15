import { Mail, MapPin, Navigation, Phone, ReceiptText } from "lucide-react";
import type { ReactNode } from "react";

import { CopyButton } from "@/components/common/CopyButton";
import {
  addressMultiline,
  addressOneLine,
  company,
  mailtoUrl,
  telUrl,
} from "@/config/site";
import { cn } from "@/lib/cn";

/** "Get Directions" link to the official Google Maps place. */
export function DirectionsLink({ variant = "outline" }: { variant?: "outline" | "text" }) {
  return (
    <a
      href={company.mapsPlaceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-semibold",
        variant === "outline"
          ? "min-h-9 rounded-sm border px-3 hover:bg-white/5"
          : "min-h-8 px-1 hover:underline",
      )}
      style={{ color: "var(--tone-accent)", borderColor: "var(--tone-accent)" }}
    >
      <Navigation aria-hidden size={18} />
      Get Directions
    </a>
  );
}

/**
 * Email, phone, address and GSTIN with links and copy buttons
 * (ContactChannelList). `compact` drops the icons (home enquiry band).
 * Office hours are not yet supplied, so they are not shown.
 */
export function ContactChannels({ compact = false }: { compact?: boolean }) {
  const valueClass = cn(
    "leading-[1.5]",
    compact ? "text-[13px]" : "text-[15px]",
  );
  const linkClass = cn(valueClass, "font-semibold underline decoration-[var(--tone-accent)] underline-offset-2");
  return (
    <dl>
      <Row compact={compact} icon={<Mail aria-hidden />} label="Email">
        <span className="flex items-center gap-1">
          <a
            href={mailtoUrl(company.enquiryEmail, { subject: "Product enquiry" })}
            className={cn(linkClass, "inline-flex min-h-8 items-center")}
            style={{ color: "var(--tone-fg)" }}
            aria-label={`Send an email: ${company.enquiryEmail}`}
          >
            {company.enquiryEmail}
          </a>
          <CopyButton text={company.enquiryEmail} label="email" size={compact ? 14 : 16} className="text-[var(--tone-accent)]" />
        </span>
      </Row>
      <Row compact={compact} icon={<Phone aria-hidden />} label="Phone">
        <span className="flex items-center gap-1">
          <a
            href={telUrl(company.businessPhone)}
            className={cn(linkClass, "inline-flex min-h-8 items-center")}
            style={{ color: "var(--tone-fg)" }}
            aria-label={`Call: ${company.businessPhone}`}
          >
            {company.businessPhone}
          </a>
          <CopyButton text={company.businessPhone} label="phone number" size={compact ? 14 : 16} className="text-[var(--tone-accent)]" />
        </span>
      </Row>
      <Row compact={compact} icon={<MapPin aria-hidden />} label="Registered Office / Plant Address">
        <span className="flex items-start gap-1">
          <span className={cn(valueClass, "whitespace-pre-line")} style={{ color: "var(--tone-fg)" }}>
            {`${company.legalEntityName}\n${company.recognition}\n${addressMultiline}`}
          </span>
          <CopyButton text={addressOneLine} label="address" size={compact ? 14 : 16} className="text-[var(--tone-accent)]" />
        </span>
        <div className="mt-2">
          <DirectionsLink />
        </div>
      </Row>
      <Row compact={compact} icon={<ReceiptText aria-hidden />} label="GSTIN">
        <span className="flex items-center gap-1">
          <span className={valueClass} style={{ color: "var(--tone-fg)" }}>
            {company.gstin}
          </span>
          <CopyButton text={company.gstin} label="GSTIN" size={compact ? 14 : 16} className="text-[var(--tone-accent)]" />
        </span>
      </Row>
    </dl>
  );
}

function Row({
  compact,
  icon,
  label,
  children,
}: {
  compact: boolean;
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    // Only dt/dd may sit in a dl group, so the icon lives inside the dt.
    <div className={cn("relative", compact ? "mb-3" : "mb-4 pl-9")}>
      <dt className="text-[13px]" style={{ color: "var(--tone-body)" }}>
        {!compact ? (
          <span className="absolute top-0.5 left-0 [&>svg]:size-6" style={{ color: "var(--tone-accent)" }}>
            {icon}
          </span>
        ) : null}
        {label}
      </dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}
