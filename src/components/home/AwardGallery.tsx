"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { awardContent } from "@/data/content";

const label = (i: number) => `Award gallery photo ${i + 1} of ${awardContent.gallery.length}`;

/**
 * Justified photo rows (3 per row on wide screens, 2 on tablets, 1 on
 * phones) with a keyboard-accessible lightbox (arrows, Escape).
 */
export function AwardGallery() {
  const photos = awardContent.gallery;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  // Rows of three; each tile's flex-grow is its aspect ratio so a row's
  // photos share one height (justified layout).
  const rows: (typeof photos)[] = [];
  for (let i = 0; i < photos.length; i += 3) rows.push(photos.slice(i, i + 3));

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className="mt-6 flex flex-col gap-3">
        {rows.map((row, r) => (
          <div key={r} className="flex flex-col gap-3 tablet:flex-row">
            {row.map(([src, w, h], j) => {
              const i = r * 3 + j;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => show(i)}
                  aria-label={`${label(i)}, open full size`}
                  className="group relative overflow-hidden rounded-md bg-white/5 focus-visible:outline-highlight"
                  style={{ flex: `${w / h} 1 0%`, aspectRatio: `${w} / ${h}` }}
                >
                  <Image
                    src={src}
                    alt={label(i)}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Award gallery"
        className="m-auto h-dvh max-h-none w-dvw max-w-none bg-black/90 p-0 text-white backdrop:bg-black/80"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {current ? (
          <div className="relative grid h-full place-items-center p-4 tablet:p-16">
            <div
              className="relative max-h-full w-full max-w-[1200px]"
              style={{ aspectRatio: `${current[1]} / ${current[2]}`, maxHeight: "calc(100dvh - 8rem)" }}
            >
              <Image src={current[0]} alt={label(open!)} fill sizes="100vw" className="object-contain" />
            </div>
            <p aria-live="polite" className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
              {open! + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close"
              className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X aria-hidden size={22} />
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 tablet:left-4"
            >
              <ChevronLeft aria-hidden size={24} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 tablet:right-4"
            >
              <ChevronRight aria-hidden size={24} />
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
