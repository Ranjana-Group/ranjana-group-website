"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { SectionHeading } from "@/components/common/SectionHeading";
import { Split } from "@/components/common/Split";
import { manufacturingContent as c } from "@/data/content";
import { infrastructureGallery } from "@/data/images";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 60_000;

/**
 * Production infrastructure: photo carousel linked both ways to the list of
 * facility areas (slide i ↔ area i). Auto-advances once a minute unless the
 * user prefers reduced motion; any manual change restarts the timer.
 */
export function Infrastructure() {
  const [active, setActive] = useState(0);
  const n = infrastructureGallery.length;
  const go = (i: number) => setActive((i + n) % n);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % n), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [active, n]);

  return (
    <Split
      startFr={5}
      endFr={6}
      endFirstWhenStacked
      start={
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Ranjana Group of Industries Private Limited production facilities"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(active + 1);
            if (e.key === "ArrowLeft") go(active - 1);
          }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-white/5 shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
            {infrastructureGallery.map((img, i) => (
              <Image
                key={i}
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholder="blur"
                aria-hidden={i !== active}
                className={cn(
                  "object-cover transition-opacity duration-500",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white hover:bg-black/65"
            >
              <ChevronLeft aria-hidden size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white hover:bg-black/65"
            >
              <ChevronRight aria-hidden size={22} />
            </button>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {infrastructureGallery.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1} of ${n}`}
                aria-current={i === active}
                className="grid size-6 place-items-center"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all",
                    i === active ? "w-6 bg-accent" : "w-2 bg-white/40",
                  )}
                />
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {`Photo ${active + 1} of ${n}: ${infrastructureGallery[active].alt}`}
          </p>
        </div>
      }
      end={
        <div>
          <SectionHeading eyebrow="Infrastructure" title={c.infraTitle} intro={c.infraIntro} />
          <ul className="mt-6">
            {c.facilityAreas.map((a, i) => {
              const Icon = a.icon;
              const on = i === active;
              return (
                <li key={a.label}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-pressed={on}
                    className={cn(
                      "flex min-h-12 w-full items-center gap-4 border-b border-b-white/14 border-l-[3px] px-4 py-3.5 text-left font-semibold transition-colors",
                      on
                        ? "border-l-white bg-accent/12 text-white"
                        : "border-l-transparent text-on-primary-muted hover:bg-white/5 hover:text-white",
                    )}
                  >
                    <Icon aria-hidden size={22} className={on ? "text-accent" : "text-accent/70"} />
                    {a.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      }
    />
  );
}
