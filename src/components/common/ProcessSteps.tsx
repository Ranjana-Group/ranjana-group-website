import type { FeatureItem } from "@/data/content";

const pad = (n: number) => String(n).padStart(2, "0");

function StepNumber({ n }: { n: number }) {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-accent/5 text-[13px] font-semibold text-accent-text">
      {pad(n)}
    </span>
  );
}

/**
 * Numbered process (ProcessStepsView): a vertical timeline on phones,
 * columns from tablet up (3 per row on tablet, all in one row on laptop).
 */
export function ProcessSteps({ steps }: { steps: FeatureItem[] }) {
  const laptopCols =
    steps.length >= 5 ? "laptop:grid-cols-5" : steps.length === 4 ? "laptop:grid-cols-4" : "laptop:grid-cols-3";
  return (
    <ol className={`grid grid-cols-1 tablet:grid-cols-3 tablet:gap-x-4 tablet:gap-y-8 ${laptopCols}`}>
      {steps.map((s, i) => {
        const Icon = s.icon;
        const last = i === steps.length - 1;
        return (
          <li key={s.title} aria-label={`Step ${i + 1}`} className="flex gap-4 tablet:block">
            {/* Mobile timeline rail */}
            <div className="flex flex-col items-center tablet:hidden">
              <StepNumber n={i + 1} />
              {!last ? <span aria-hidden className="w-px flex-1 bg-line" /> : null}
            </div>
            {/* Tablet+ header row */}
            <div className="hidden items-center gap-3 tablet:flex">
              <StepNumber n={i + 1} />
              <span aria-hidden className="h-px flex-1 bg-line" />
            </div>
            <div className={last ? "flex-1" : "flex-1 pb-6 tablet:pb-0"}>
              <div className="flex items-center gap-2 tablet:mt-4 tablet:block">
                <Icon aria-hidden className="size-5 text-accent-text tablet:size-6" />
                <h3 className="h3 tablet:mt-3">{s.title}</h3>
              </div>
              <p className="mt-1 text-[13px] leading-[1.5] text-body">{s.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
