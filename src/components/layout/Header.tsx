"use client";

import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { useEnquiryDialog } from "@/components/enquiry/EnquiryDialog";
import {
  isGroup,
  isLinkActive,
  primaryNav,
  routes,
  type NavGroup,
} from "@/config/routes";
import { cn } from "@/lib/cn";

import { BrandWordmark } from "./BrandWordmark";
import { MobileMenu } from "./MobileMenu";

/**
 * Pages that open with a dark full-bleed banner. There the header floats
 * transparently over the photo until the page scrolls (site_shell.dart).
 */
const cinematicPaths = new Set([
  routes.about.path,
  routes.products.path,
  routes.manufacturing.path,
  routes.quality.path,
  routes.sustainability.path,
  routes.industries.path,
  routes.news.path,
  routes.contact.path,
  routes.privacy.path,
  routes.terms.path,
]);

const CONDENSE_AFTER = 24;

export function Header() {
  const pathname = usePathname();
  const openEnquiry = useEnquiryDialog();
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cinematic = cinematicPaths.has(pathname);
  const transparent = cinematic && !condensed;

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > CONDENSE_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,min-height] duration-200",
          transparent
            ? "bg-[linear-gradient(180deg,rgba(4,20,42,0.70),rgba(4,20,42,0))]"
            : cn("border-b border-white/8", condensed ? "bg-primary/90 backdrop-blur-[14px]" : "bg-primary"),
          condensed && "shadow-[0_4px_16px_rgba(7,29,58,0.12)]",
        )}
      >
        <div
          className={cn(
            "container-site flex items-center transition-[min-height] duration-200",
            condensed ? "min-h-14 laptop:min-h-15" : "min-h-14 laptop:min-h-18",
          )}
        >
          {/* Compact below laptop or once scrolled (only one is displayed). */}
          <BrandWordmark compact className="laptop:hidden" />
          <BrandWordmark compact={condensed} className="max-laptop:hidden" />
          <div className="flex-1" />

          {/* Desktop navigation (laptop and up) */}
          <nav aria-label="Main" className="hidden items-center laptop:flex">
            <ul className="flex items-center">
              {primaryNav.map((entry) =>
                isGroup(entry) ? (
                  <li key={entry.label}>
                    <NavMenu group={entry} pathname={pathname} />
                  </li>
                ) : (
                  <li key={entry.path}>
                    <NavItem
                      href={entry.path}
                      label={entry.label}
                      active={isLinkActive(entry.path, pathname)}
                    />
                  </li>
                ),
              )}
            </ul>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openEnquiry({ type: "quote" })}
              className="btn btn-primary btn-compact ml-3"
            >
              Enquiry Now
            </button>
          </nav>

          {/* Tablet: quote button + menu; mobile: menu only */}
          <div className="flex items-center gap-2 laptop:hidden">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openEnquiry({ type: "quote" })}
              className="btn btn-primary btn-compact hidden tablet:inline-flex"
            >
              Enquiry Now
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-sm text-white hover:bg-white/10"
            >
              <Menu aria-hidden size={24} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}

function NavItem({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex min-h-10 items-center px-1.5 text-sm font-medium tracking-[0.01em] transition-colors laptop:px-2 desktop:px-2.5",
        active ? "text-white" : "text-white/85 hover:text-white",
      )}
    >
      {label}
      {active ? (
        <span aria-hidden className="absolute inset-x-1.5 bottom-0 h-0.5 rounded-[1px] bg-accent laptop:inset-x-2 desktop:inset-x-2.5" />
      ) : null}
    </Link>
  );
}

/** Dropdown group (Company, Join Us): click or keyboard to open; Escape closes. */
function NavMenu({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const active = group.children.some((c) => isLinkActive(c.path, pathname));

  // Close the menu after navigation (state adjusted during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const items = () =>
    Array.from(rootRef.current?.querySelectorAll<HTMLAnchorElement>("[role=menuitem]") ?? []);

  function onKeyDown(e: React.KeyboardEvent) {
    const list = items();
    const index = list.indexOf(document.activeElement as HTMLAnchorElement);
    switch (e.key) {
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
          buttonRef.current?.focus();
        }
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!open) setOpen(true);
        requestAnimationFrame(() => items()[index < 0 ? 0 : (index + 1) % list.length]?.focus());
        break;
      case "ArrowUp":
        e.preventDefault();
        if (open && index >= 0) list[(index - 1 + list.length) % list.length]?.focus();
        break;
      case "Home":
        if (open && index >= 0) {
          e.preventDefault();
          list[0]?.focus();
        }
        break;
      case "End":
        if (open && index >= 0) {
          e.preventDefault();
          list[list.length - 1]?.focus();
        }
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "relative flex min-h-10 items-center gap-0.5 px-1.5 text-sm font-medium tracking-[0.01em] transition-colors laptop:px-2 desktop:px-2.5",
          active || open ? "text-white" : "text-white/85 hover:text-white",
        )}
      >
        {group.label}
        <ChevronDown
          aria-hidden
          size={18}
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
        {active ? (
          <span aria-hidden className="absolute inset-x-1.5 bottom-0 h-0.5 rounded-[1px] bg-accent laptop:inset-x-2 desktop:inset-x-2.5" />
        ) : null}
      </button>
      <div
        id={menuId}
        role="menu"
        aria-label={group.label}
        hidden={!open}
        className="absolute top-full left-0 mt-1.5 min-w-[200px] rounded-md border border-line bg-white py-1.5 shadow-menu"
      >
        {group.children.map((c) => {
          const current = isLinkActive(c.path, pathname);
          return (
            <Link
              key={c.path}
              href={c.path}
              role="menuitem"
              aria-current={current ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "flex min-h-11 items-center px-4 text-sm font-medium hover:bg-primary/5 focus-visible:bg-primary/5",
                current ? "text-accent-text" : "text-primary",
              )}
            >
              {c.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
