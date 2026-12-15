import { ChevronRight, Mail, MapPin, Navigation, Phone, ReceiptText, Trophy } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { CopyButton } from "@/components/common/CopyButton";
import { footerCompanyNav, footerExploreNav, legalNav, type NavLink } from "@/config/routes";
import {
  addressMultiline,
  addressOneLine,
  company,
  mailtoUrl,
  telUrl,
} from "@/config/site";

import { BrandWordmark } from "./BrandWordmark";
import { SocialIcons } from "./SocialIcons";

/** Site footer (SiteFooter). */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-2 border-accent/90 bg-primary-dark text-white">
      <div className="container-site pt-12 pb-20 laptop:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 tablet:grid-cols-4 laptop:grid-cols-[4fr_2fr_2fr_4fr] laptop:gap-x-10">
          <div className="col-span-2 max-w-[380px] tablet:col-span-4 laptop:col-span-1">
            <BrandWordmark />
            <p className="mt-4 text-sm font-semibold text-white">{company.legalEntityName}</p>
            <p className="mt-2 text-[13px] leading-[1.6] text-on-primary-muted">
              Transforming used oil into Re-Refined Base Oil (RRBO), lubricants and grease for
              industrial applications across India.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-sm border border-highlight/45 bg-highlight/10 px-3 py-1.5 text-[13px] font-semibold text-highlight">
              <Trophy aria-hidden size={18} />
              National Award Winner
            </p>
            <div className="mt-6">
              <ColumnTitle>Follow us</ColumnTitle>
              <SocialIcons />
            </div>
          </div>
          <LinkColumn title="Company" links={footerCompanyNav} />
          <LinkColumn title="Quick Links" links={footerExploreNav} />
          <div className="col-span-2 laptop:col-span-1">
            <ColumnTitle>Get in Touch</ColumnTitle>
            <ContactRow icon={<Mail size={17} />} label="Email">
              <a href={mailtoUrl(company.enquiryEmail)} className="font-medium text-white hover:underline">
                {company.enquiryEmail}
              </a>
              <CopyButton text={company.enquiryEmail} label="email" className="text-accent" size={15} />
            </ContactRow>
            <ContactRow icon={<Phone size={17} />} label="Phone">
              <a href={telUrl(company.businessPhone)} className="font-medium text-white hover:underline">
                {company.businessPhone}
              </a>
              <CopyButton text={company.businessPhone} label="phone number" className="text-accent" size={15} />
            </ContactRow>
            <ContactRow icon={<MapPin size={17} />} label="Registered Office / Plant Address">
              <span className="flex flex-col">
                <span className="flex items-start">
                  <span className="whitespace-pre-line text-white">{addressMultiline}</span>
                  <CopyButton text={addressOneLine} label="address" className="text-accent" size={15} />
                </span>
                <a
                  href={company.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex min-h-8 items-center gap-1.5 self-start px-1 text-sm font-semibold text-accent hover:underline"
                >
                  <Navigation aria-hidden size={16} />
                  Get Directions
                </a>
              </span>
            </ContactRow>
            <ContactRow icon={<ReceiptText size={17} />} label="GSTIN">
              <span className="text-white">{company.gstin}</span>
              <CopyButton text={company.gstin} label="GSTIN" className="text-accent" size={15} />
            </ContactRow>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 py-6 laptop:mt-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="text-[13px] text-on-primary-muted">
              © {year} {company.legalEntityName}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-6">
              {legalNav.map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className="text-[13px] text-on-primary-muted hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4">
      <h2 className="text-sm font-semibold text-white">{children}</h2>
      <span aria-hidden className="mt-2 block h-0.5 w-7 bg-accent" />
    </div>
  );
}

function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.path}>
            <Link
              href={l.path}
              className="group flex min-h-9 items-center gap-1 text-sm text-on-primary-muted transition-colors hover:text-white"
            >
              <ChevronRight
                aria-hidden
                size={16}
                className="-ml-1 w-0 text-accent opacity-0 transition-all group-hover:w-4 group-hover:opacity-100"
              />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span aria-hidden className="grid size-[34px] shrink-0 place-items-center rounded-sm border border-white/10 bg-white/6 text-accent">
        {icon}
      </span>
      <div className="min-w-0 text-sm">
        <p className="text-xs text-on-primary-muted">{label}</p>
        <div className="flex items-center">{children}</div>
      </div>
    </div>
  );
}
