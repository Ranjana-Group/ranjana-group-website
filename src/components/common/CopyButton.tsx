"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";

/** Copies [text] to the clipboard and confirms with a tick (CopyButton). */
export function CopyButton({
  text,
  label,
  className,
  size = 16,
}: {
  text: string;
  /** What is copied, e.g. "email" → "Copy email". */
  label: string;
  className?: string;
  size?: number;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? "Copied" : `Copy ${label}`}
      className={cn(
        "inline-grid size-8 shrink-0 place-items-center rounded-sm transition-colors hover:bg-current/10",
        className,
      )}
    >
      {copied ? <Check aria-hidden size={size} /> : <Copy aria-hidden size={size} />}
      <span aria-live="polite" className="sr-only">
        {copied ? `${label} copied to clipboard` : ""}
      </span>
    </button>
  );
}
