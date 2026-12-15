"use client";

import { BriefcaseBusiness, MapPin, SearchX } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/common/SectionHeading";
import { careerJobPath } from "@/config/routes";
import { careerContent } from "@/data/content";
import { jobMatches, jobOpenings, type JobOpening } from "@/data/careers";

import { ApplyButton } from "./ApplicationDialog";

export function SampleTag() {
  return (
    <span className="rounded-xs bg-notice-bg px-1.5 py-0.5 text-[11px] font-semibold tracking-[0.07em] text-notice-text">
      SAMPLE — NOT A REAL VACANCY
    </span>
  );
}

export function JobMeta({ job }: { job: JobOpening }) {
  const items = [job.department, job.location, job.employmentType].filter(Boolean);
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
      {items.map((t, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i === 1 && job.location ? <MapPin aria-hidden size={14} /> : null}
          {t}
        </span>
      ))}
    </p>
  );
}

function EmptyState({ icon: Icon, message, action }: { icon: typeof SearchX; message: string; action?: React.ReactNode }) {
  return (
    <div className="card flex flex-col items-center rounded-md p-8 text-center">
      <Icon aria-hidden size={36} className="text-accent-text" />
      <p className="lead mt-3 max-w-[560px] text-body">{message}</p>
      <div className="mt-4">
        {action ?? (
          <ApplyButton className="btn btn-primary">Submit Your Profile</ApplyButton>
        )}
      </div>
    </div>
  );
}

/** "Current Openings": search, department / location filters and job cards. */
export function JobOpenings() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("");
  const [loc, setLoc] = useState("");
  const departments = useMemo(() => [...new Set(jobOpenings.map((j) => j.department))], []);
  const locations = useMemo(
    () => [...new Set(jobOpenings.map((j) => j.location).filter((l): l is string => Boolean(l)))],
    [],
  );
  const shown = jobOpenings.filter(
    (j) => jobMatches(j, q) && (!dept || j.department === dept) && (!loc || j.location === loc),
  );

  return (
    <div id="openings" className="scroll-mt-[calc(var(--header-h)+16px)]">
      <SectionHeading
        eyebrow="Join the team"
        title="Current Openings"
        intro="Browse the positions we are hiring for. Select a role to see its details and apply online."
      />
      <div className="mt-8">
        {jobOpenings.length === 0 ? (
          <EmptyState icon={BriefcaseBusiness} message={careerContent.noOpeningsText} />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 tablet:grid-cols-3">
              <div>
                <label htmlFor="jobs-search" className="mb-1.5 block text-sm font-semibold text-ink">
                  Search
                </label>
                <input
                  id="jobs-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Job title or keyword"
                  className="field"
                />
              </div>
              {(
                [
                  ["jobs-department", "Department", "All departments", dept, setDept, departments],
                  ["jobs-location", "Location", "All locations", loc, setLoc, locations],
                ] as const
              ).map(([key, label, all, value, set, options]) => (
                <div key={key}>
                  <label htmlFor={key} className="mb-1.5 block text-sm font-semibold text-ink">
                    {label}
                  </label>
                  <select id={key} value={value} onChange={(e) => set(e.target.value)} className="field">
                    <option value="">{all}</option>
                    {options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <p aria-live="polite" className="mt-4 text-sm text-muted">
              {`${shown.length} of ${jobOpenings.length} ${jobOpenings.length === 1 ? "opening" : "openings"}`}
            </p>
            {shown.length === 0 ? (
              <div className="mt-4">
                <EmptyState
                  icon={SearchX}
                  message="No openings match your search. Try other keywords or clear the filters."
                  action={
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setQ("");
                        setDept("");
                        setLoc("");
                      }}
                    >
                      Clear search and filters
                    </button>
                  }
                />
              </div>
            ) : (
              <ul className="mt-4 grid grid-cols-1 gap-4 tablet:grid-cols-2">
                {shown.map((job) => (
                  <li key={job.slug}>
                    <article aria-label={`Job opening: ${job.title}`} className="card flex h-full flex-col rounded-md p-5 tablet:p-6">
                      {job.isSample ? (
                        <div className="mb-2">
                          <SampleTag />
                        </div>
                      ) : null}
                      <h3 className="h3">{job.title}</h3>
                      <div className="mt-1">
                        <JobMeta job={job} />
                      </div>
                      <p className="mt-3 line-clamp-3 flex-1 text-[15px] text-body">{job.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <Link href={careerJobPath(job.slug)} className="btn btn-outline btn-sm">
                          View Details
                        </Link>
                        <ApplyButton job={job} className="btn btn-primary btn-sm">
                          Apply Now
                        </ApplyButton>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
