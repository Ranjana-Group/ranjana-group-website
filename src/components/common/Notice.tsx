import { BUSINESS_DATA_PLACEHOLDER, DEMO_DATA_LABEL } from "@/config/site";
import { cn } from "@/lib/cn";

/** Orange notice chip: "PLACEHOLDER — BUSINESS DATA REQUIRED" or "DEMO DATA". */
export function PlaceholderNotice({
  demo = false,
  className,
}: {
  demo?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-block rounded-xs border-l-[3px] border-accent bg-notice-bg px-3 py-1.5 text-[13px] font-semibold text-notice-text",
        className,
      )}
    >
      {demo ? DEMO_DATA_LABEL : BUSINESS_DATA_PLACEHOLDER}
    </p>
  );
}

/** Small inline DEMO DATA tag. */
export function DemoTag() {
  return (
    <span className="rounded-xs bg-notice-bg px-1.5 py-0.5 text-[11px] font-semibold tracking-[0.07em] text-notice-text">
      {DEMO_DATA_LABEL}
    </span>
  );
}
