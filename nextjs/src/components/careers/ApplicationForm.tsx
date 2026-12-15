"use client";

import { CircleCheck, FileUp, Loader2, Send } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";

import { Callout } from "@/components/enquiry/EnquiryForm";
import { GENERAL_APPLICATION, jobOpenings, type JobOpening } from "@/data/careers";
import { cn } from "@/lib/cn";
import { careersConfigured, EmailJsError, emailJsConfig, sendEmailJs } from "@/lib/emailjs";
import { validators } from "@/lib/enquiry";

export const APPLICATION_HEADING = "Apply to Ranjana Group of Industries Private Limited";
const CONSENT =
  "I agree that Ranjana Group of Industries Private Limited may use the information and CV I submit for recruitment purposes.";
const COOLDOWN_MS = 60_000;
const COOLDOWN_KEY = "ranjana.application.lastSent";

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type Resume = { name: string; size: number; dataUrl: string; isPdf: boolean };

const fieldErrors = {
  fullName: (v: string) => validators.required(v, "your full name") ?? validators.maxLength(v.trim(), 100, "Name"),
  email: (v: string) => validators.required(v, "your email address") ?? validators.email(v),
  mobile: (v: string) => validators.contactNumber(v),
  location: (v: string) => validators.maxLength(v.trim(), 100, "Location"),
  experience: (v: string) => validators.maxLength(v.trim(), 100, "Experience"),
  note: (v: string) => validators.maxLength(v.trim(), 1500, "Cover note"),
};
type Field = keyof typeof fieldErrors;
const emptyValues: Record<Field, string> = { fullName: "", email: "", mobile: "", location: "", experience: "", note: "" };

function resumeError(file: Resume | null, maxBytes: number) {
  if (!file) return "Please attach your CV as a PDF file.";
  if (!file.name.toLowerCase().endsWith(".pdf") || !file.isPdf) {
    return "Only PDF files are accepted. Please choose a PDF version of your CV.";
  }
  if (file.size === 0) return "This file is empty. Please choose another.";
  if (file.size > maxBytes) {
    return `This file is ${formatFileSize(file.size)}. Please attach a PDF of at most ${formatFileSize(maxBytes)}.`;
  }
  return null;
}

async function readResume(file: File): Promise<Resume> {
  const head = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  // PDF files start with "%PDF-".
  const isPdf = head.length >= 5 && [0x25, 0x50, 0x44, 0x46, 0x2d].every((b, i) => head[i] === b);
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).replace(/^data:[^;]*;/, "data:application/pdf;"));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
  return { name: file.name, size: file.size, dataUrl, isPdf };
}

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; position: string }
  | { kind: "error"; title: string; body: string };

const errors = {
  notConfigured: {
    title: "Online applications are not available yet",
    body: "We could not send your application because online applications are still being set up. Please try again later. Your details are still filled in.",
  },
  network: {
    title: "Your application was not sent",
    body: 'We could not reach the email service. Please check your internet connection and press "Try again". Your details are still filled in.',
  },
  rejected: {
    title: "Your application was not sent",
    body: "The email service could not accept your application right now. Please try again in a few minutes. Your details are still filled in.",
  },
  cooldown: {
    title: "Please wait a moment",
    body: "An application was just sent from this browser. Please wait a minute before sending another one.",
  },
};

/**
 * Careers application (General Application or a specific opening). Sends
 * by EmailJS with the CV attached as a Base64 PDF; nothing is stored here.
 */
export function ApplicationForm({ job, onClose }: { job?: JobOpening; onClose?: () => void }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [position, setPosition] = useState(job?.title ?? GENERAL_APPLICATION);
  const [values, setValues] = useState(emptyValues);
  const [resume, setResume] = useState<Resume | null>(null);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const maxBytes = emailJsConfig.maxResumeBytes;

  const errs: Partial<Record<Field | "resume" | "consent", string | null>> = submitted
    ? {
        ...Object.fromEntries((Object.keys(fieldErrors) as Field[]).map((f) => [f, fieldErrors[f](values[f])])),
        resume: resumeError(resume, maxBytes),
        consent: consent ? null : "Please give your consent so we can consider your application.",
      }
    : {};

  const id = (f: string) => `${uid}-${f}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    const form = e.currentTarget;
    const hasError =
      (Object.keys(fieldErrors) as Field[]).some((f) => fieldErrors[f](values[f])) ||
      resumeError(resume, maxBytes) ||
      !consent;
    if (hasError) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    // Honeypot: bots fill the hidden "website" field; pretend success.
    if ((new FormData(form).get("website") as string)?.trim()) {
      setStatus({ kind: "sent", position });
      return;
    }
    if (!careersConfigured()) {
      setStatus({ kind: "error", ...errors.notConfigured });
      return;
    }
    const last = Number(localStorage.getItem(COOLDOWN_KEY) ?? 0);
    if (Date.now() - last < COOLDOWN_MS) {
      setStatus({ kind: "error", ...errors.cooldown });
      return;
    }
    setStatus({ kind: "sending" });
    const opt = (v: string) => v.trim() || "Not provided";
    try {
      await sendEmailJs(
        emailJsConfig.careersTemplateId,
        {
          position,
          job_slug: jobOpenings.find((j) => j.title === position)?.slug ?? "",
          full_name: values.fullName.trim(),
          email: values.email.trim(),
          reply_to: values.email.trim(),
          mobile: values.mobile.trim(),
          current_location: opt(values.location),
          total_experience: opt(values.experience),
          cover_note: opt(values.note),
          resume_filename: resume!.name,
          resume_size: formatFileSize(resume!.size),
          resume: resume!.dataUrl,
        },
        { timeoutMs: 60_000 },
      );
      localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      setStatus({ kind: "sent", position });
    } catch (err) {
      setStatus({ kind: "error", ...(err instanceof EmailJsError && err.network ? errors.network : errors.rejected) });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="py-4 text-center">
        <CircleCheck aria-hidden size={48} className="mx-auto text-success" />
        <h2 className="h3 mt-4">Application sent</h2>
        <p role="status" className="mx-auto mt-3 max-w-[520px] text-body">
          {`Thank you. Your application for "${status.position}" has been sent to our recruitment team. If your profile matches our requirements, we will contact you by email or phone.`}
        </p>
        {onClose ? (
          <button type="button" onClick={onClose} className="btn btn-primary mt-6">
            Close
          </button>
        ) : null}
      </div>
    );
  }

  const text = (f: Field, label: string, opts: { type?: string; hint?: string; autoComplete?: string; multiline?: boolean } = {}) => {
    const err = errs[f];
    const common = {
      id: id(f),
      name: f,
      value: values[f],
      "aria-invalid": err ? ("true" as const) : undefined,
      "aria-describedby": err ? id(`${f}-err`) : undefined,
      placeholder: opts.hint,
      autoComplete: opts.autoComplete,
      className: cn("field", err && "border-error"),
      onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [f]: e.target.value })),
    };
    return (
      <div>
        <label htmlFor={id(f)} className="mb-1.5 block text-sm font-semibold text-ink">
          {label}
        </label>
        {opts.multiline ? (
          <textarea {...common} rows={5} maxLength={1500} />
        ) : (
          <input {...common} type={opts.type ?? "text"} />
        )}
        {err ? (
          <p id={id(`${f}-err`)} className="mt-1 text-[13px] text-error">
            {err}
          </p>
        ) : null}
      </div>
    );
  };

  const sending = status.kind === "sending";
  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby={id("heading")}>
      <h2 id={id("heading")} className="h4 pr-12">
        {APPLICATION_HEADING}
      </h2>
      <p className="mt-1 text-sm text-muted">
        Fields marked * are required. Your details are sent to our recruitment team by email and are not stored on
        this website.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-4 tablet:grid-cols-2">
        <div className="tablet:col-span-2">
          <label htmlFor={id("position")} className="mb-1.5 block text-sm font-semibold text-ink">
            Position applied for *
          </label>
          <select id={id("position")} value={position} onChange={(e) => setPosition(e.target.value)} className="field">
            <option>{GENERAL_APPLICATION}</option>
            {jobOpenings.map((j) => (
              <option key={j.slug}>{j.title}</option>
            ))}
          </select>
        </div>
        <div className="tablet:col-span-2">{text("fullName", "Full name *", { autoComplete: "name" })}</div>
        {text("email", "Email address *", { type: "email", autoComplete: "email" })}
        {text("mobile", "Mobile number *", { type: "tel", hint: "+91 98765 43210", autoComplete: "tel" })}
        {text("location", "Current location (optional)", { autoComplete: "address-level2" })}
        {text("experience", "Total experience (optional)", { hint: "e.g. 3 years in lubricant manufacturing" })}
        <div className="tablet:col-span-2">{text("note", "Cover note (optional)", { multiline: true })}</div>
        <div className="tablet:col-span-2">
          <p className="mb-1.5 text-sm font-semibold text-ink" id={id("resume-label")}>
            {`CV / Resume (PDF, max ${formatFileSize(maxBytes)}) *`}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <label className="btn btn-outline btn-sm cursor-pointer focus-within:outline-2 focus-within:outline-accent">
              <FileUp aria-hidden size={18} />
              {resume ? "Change file" : "Choose PDF file"}
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="sr-only"
                aria-labelledby={id("resume-label")}
                aria-invalid={errs.resume ? "true" : undefined}
                aria-describedby={errs.resume ? id("resume-err") : undefined}
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  setResume(f ? await readResume(f) : null);
                }}
              />
            </label>
            <span className="text-sm text-body">
              {resume ? `${resume.name} (${formatFileSize(resume.size)})` : "No file chosen"}
            </span>
          </div>
          {errs.resume ? (
            <p id={id("resume-err")} className="mt-1 text-[13px] text-error">
              {errs.resume}
            </p>
          ) : null}
        </div>
        <div className="tablet:col-span-2">
          <label className="flex items-start gap-3 text-sm text-body">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={errs.consent ? "true" : undefined}
              aria-describedby={errs.consent ? id("consent-err") : undefined}
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            <span>{`${CONSENT} *`}</span>
          </label>
          {errs.consent ? (
            <p id={id("consent-err")} className="mt-1 text-[13px] text-error">
              {errs.consent}
            </p>
          ) : null}
        </div>
        {/* Honeypot, hidden from people and assistive technology. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      {status.kind === "error" ? (
        <Callout tone="error" className="mt-6 p-4">
          <div role="alert">
          <p className="font-semibold">{status.title}</p>
          <p className="mt-1">{status.body}</p>
          {process.env.NODE_ENV === "development" && !careersConfigured() ? (
            <p className="mt-2 text-xs">
              Developer: EmailJS is not configured (missing NEXT_PUBLIC_EMAILJS_TEMPLATE_ID). See .env.example.
            </p>
          ) : null}
          </div>
        </Callout>
      ) : null}
      <button type="submit" disabled={sending} className="btn btn-primary mt-6 w-full tablet:w-auto">
        {sending ? <Loader2 aria-hidden size={18} className="animate-spin" /> : <Send aria-hidden size={18} />}
        {sending ? "Sending application…" : status.kind === "error" ? "Try again" : "Submit application"}
      </button>
    </form>
  );
}
