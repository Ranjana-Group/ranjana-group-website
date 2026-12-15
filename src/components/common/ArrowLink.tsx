import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** Text link with a trailing arrow (ArrowLink). */
export function ArrowLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
      style={{ color: "var(--tone-accent)" }}
    >
      <span className="underline-offset-4 group-hover:underline">{label}</span>
      <ArrowRight
        aria-hidden
        size={18}
        className="transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  );
}
