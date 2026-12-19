import { Send } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ArrowLink } from "@/components/common/ArrowLink";
import { Section } from "@/components/common/Section";
import { ApplicationDialogProvider, ApplyButton } from "@/components/careers/ApplicationDialog";
import { JobMeta, SampleTag } from "@/components/careers/JobOpenings";
import { careerJobPath, routes } from "@/config/routes";
import { getJob, jobOpenings } from "@/data/careers";
import { pageMetadata } from "@/lib/seo";

// Only published openings get a page; any other slug is a 404. With no
// openings published (the live state) this route renders nothing.
export const dynamicParams = false;

export function generateStaticParams() {
  // A static export needs at least one page per route. "_none" renders the
  // 404 and is deleted by scripts/postbuild.mjs.
  if (jobOpenings.length === 0) return [{ slug: "_none" }];
  return jobOpenings.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/career/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return {};
  return pageMetadata({
    title: job.title,
    description: job.summary,
    path: careerJobPath(slug),
    noIndex: Boolean(job.isSample),
  });
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="h3">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-body">
          <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent" />
          {i}
        </li>
      ))}
    </ul>
  );
}

export default async function JobPage({ params }: PageProps<"/career/[slug]">) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();
  const apply = (
    <ApplyButton job={job} className="btn btn-primary">
      <Send aria-hidden size={18} />
      Apply for this Position
    </ApplyButton>
  );
  return (
    <ApplicationDialogProvider>
      <Section scale={0.75} label="Job details">
        <div className="max-w-[760px]">
          <ArrowLink label="All openings" href={routes.career.path} />
          {job.isSample ? (
            <div className="mt-4">
              <SampleTag />
            </div>
          ) : null}
          <p className="eyebrow mt-4 text-accent-text">{job.department}</p>
          <h1 className="h1 mt-2 text-ink">{job.title}</h1>
          <div className="mt-3">
            <JobMeta job={job} />
          </div>
          {job.experience ? <p className="mt-2 text-body">{`Experience: ${job.experience}`}</p> : null}
          <div className="mt-6">{apply}</div>
          <Block title="Job summary">
            <p className="lead text-body">{job.summary}</p>
          </Block>
          {job.responsibilities?.length ? (
            <Block title="Responsibilities">
              <Bullets items={job.responsibilities} />
            </Block>
          ) : null}
          {job.qualifications?.length ? (
            <Block title="Qualifications and skills">
              <Bullets items={job.qualifications} />
            </Block>
          ) : null}
          <Block title="How to apply">
            <p className="text-body">
              {job.applicationInstructions ??
                "Apply online with your CV as a PDF file. Our team will contact shortlisted candidates."}
            </p>
            <div className="mt-4">{apply}</div>
          </Block>
        </div>
      </Section>
    </ApplicationDialogProvider>
  );
}


