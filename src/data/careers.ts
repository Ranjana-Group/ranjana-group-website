/**
 * Job openings (ported from job_openings_data.dart).
 * To publish an opening, add it to `publishedJobOpenings`. Sample openings
 * appear only in preview builds (NEXT_PUBLIC_PREVIEW=1), never in production.
 */

export type JobOpening = {
  slug: string;
  title: string;
  department: string;
  summary: string;
  location?: string;
  employmentType?: string;
  experience?: string;
  responsibilities?: string[];
  qualifications?: string[];
  applicationInstructions?: string;
  isSample?: boolean;
};

export const GENERAL_APPLICATION = "General Application";

const publishedJobOpenings: JobOpening[] = [];

const sampleJobOpenings: JobOpening[] = [
  {
    slug: "sample-plant-operator",
    title: "Plant Operator (SAMPLE)",
    department: "Manufacturing & Operations",
    location: "Sample location",
    employmentType: "Full-time",
    summary:
      "SAMPLE opening for layout testing only — not a real vacancy. Operate re-refining equipment safely and keep production records.",
    responsibilities: [
      "Sample responsibility: run assigned process equipment.",
      "Sample responsibility: record readings and report issues.",
    ],
    qualifications: ["Sample requirement: relevant technical qualification."],
    isSample: true,
  },
  {
    slug: "sample-lab-assistant",
    title: "Laboratory Assistant (SAMPLE)",
    department: "Quality & Laboratory",
    summary:
      "SAMPLE opening for layout testing only — not a real vacancy. Support routine testing of oil samples.",
    isSample: true,
  },
];

export const isPreviewBuild = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const jobOpenings: JobOpening[] = [
  ...publishedJobOpenings,
  ...(isPreviewBuild ? sampleJobOpenings : []),
];

export const getJob = (slug: string) => jobOpenings.find((j) => j.slug === slug);

export function jobMatches(job: JobOpening, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [
    job.title,
    job.department,
    job.summary,
    job.location,
    job.employmentType,
    ...(job.responsibilities ?? []),
    ...(job.qualifications ?? []),
  ].some((s) => s?.toLowerCase().includes(q));
}
