"use client";

import { CircleAlert, CircleCheck, FileText, Loader2, MailCheck, MessagesSquare, Send } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { company } from "@/config/site";
import { EmailJsError, enquiryTemplateId, sendEmailJs } from "@/lib/emailjs";
import {
  enquiryMailto,
  enquiryTemplateParams,
  productInterests,
  quantityUnits,
  requestTypeLabel,
  validators,
  type EnquiryRequest,
  type ProductInterest,
  type QuantityUnit,
  type RequestType,
} from "@/lib/enquiry";
import { cn } from "@/lib/cn";

const TEXT = {
  heading: "Enquiry Now",
  supporting: "Tell us about your requirements. Our team will get back to you shortly.",
  sentTitle: "Thank you! Your request has been sent",
  openedTitle: "Your email app has opened",
  failedTitle: "Your email app could not be opened",
  sendFailedNetwork:
    "We could not send your request. Please check your internet connection and try again.",
  sendFailedRejected: `Sorry, your request could not be sent right now. Please try again, or email us directly at ${company.enquiryEmail}.`,
};

type Fields = {
  name: string;
  company: string;
  email: string;
  mobile: string;
  message: string;
  quantity: string;
  delivery: string;
};
const emptyFields: Fields = {
  name: "",
  company: "",
  email: "",
  mobile: "",
  message: "",
  quantity: "",
  delivery: "",
};

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sendFailed"; network: boolean }
  | { kind: "sent" }
  | { kind: "opened" }
  | { kind: "failed" };

type Errors = Partial<Record<keyof Fields | "product" | "unit", string>>;

function validate(type: RequestType, f: Fields, product?: ProductInterest, unit?: QuantityUnit): Errors {
  const quote = type === "quote";
  const e: Errors = {};
  const set = (k: keyof Errors, v: string | null) => {
    if (v) e[k] = v;
  };
  set("name", validators.required(f.name, "your name"));
  set("email", validators.email(f.email));
  set("mobile", validators.contactNumber(f.mobile));
  if (!product) e.product = "Please select a product.";
  if (quote) {
    set("quantity", validators.quantity(f.quantity));
    if (!unit) e.unit = "Please select a unit.";
    set("delivery", validators.required(f.delivery, "the delivery location"));
  }
  set(
    "message",
    (quote ? null : validators.required(f.message, "your message")) ??
      validators.maxLength(f.message, 2000, "Message"),
  );
  return e;
}

/**
 * Unified enquiry form (General Enquiry / Request a Quote).
 * Sends through EmailJS; when a template is not configured it opens the
 * visitor's email app with the request prefilled (same as the Flutter site).
 */
export function EnquiryForm({
  initialType = "general",
  initialProduct,
  showHeading = true,
  onClose,
}: {
  initialType?: RequestType;
  initialProduct?: ProductInterest;
  showHeading?: boolean;
  onClose?: () => void;
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [type, setType] = useState<RequestType>(initialType);
  const [product, setProduct] = useState<ProductInterest | undefined>(initialProduct);
  const [unit, setUnit] = useState<QuantityUnit | undefined>();
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [validateLive, setValidateLive] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const quote = type === "quote";
  const templateId = enquiryTemplateId(type);

  function revalidate(next: { type?: RequestType; fields?: Fields; product?: ProductInterest; unit?: QuantityUnit }) {
    if (!validateLive) return;
    setErrors(
      validate(next.type ?? type, next.fields ?? fields, "product" in next ? next.product : product, "unit" in next ? next.unit : unit),
    );
  }

  const update = (k: keyof Fields) => (value: string) => {
    const next = { ...fields, [k]: value };
    setFields(next);
    revalidate({ fields: next });
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status.kind === "submitting") return; // no double submissions
    const found = validate(type, fields, product, unit);
    setErrors(found);
    setValidateLive(true);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)?.focus();
      return;
    }
    const t = (v: string) => (v.trim() ? v.trim() : undefined);
    const request: EnquiryRequest = {
      type,
      fullName: fields.name.trim(),
      companyName: t(fields.company),
      email: fields.email.trim(),
      mobile: fields.mobile.trim(),
      product: product!,
      message: t(fields.message),
      quantity: quote ? t(fields.quantity) : undefined,
      unit: quote ? unit : undefined,
      deliveryLocation: quote ? t(fields.delivery) : undefined,
    };
    setStatus({ kind: "submitting" });
    if (templateId) {
      try {
        await sendEmailJs(templateId, enquiryTemplateParams(request));
        setStatus({ kind: "sent" });
      } catch (err) {
        setStatus({ kind: "sendFailed", network: err instanceof EmailJsError ? err.network : false });
      }
    } else {
      try {
        window.location.href = enquiryMailto(request);
        setStatus({ kind: "opened" });
      } catch {
        setStatus({ kind: "failed" });
      }
    }
  }

  function startOver() {
    setType(initialType);
    setProduct(initialProduct);
    setUnit(undefined);
    setFields(emptyFields);
    setErrors({});
    setValidateLive(false);
    setStatus({ kind: "idle" });
  }

  const heading = showHeading ? (
    <div className="mb-6">
      <h2 className="h4">{TEXT.heading}</h2>
      <p className="mt-2 text-body">{TEXT.supporting}</p>
    </div>
  ) : null;

  if (status.kind === "sent" || status.kind === "opened" || status.kind === "failed") {
    const email = company.enquiryEmail;
    const ok = status.kind !== "failed";
    const [title, body, Icon] =
      status.kind === "sent"
        ? [TEXT.sentTitle, "Our team has received your request and will get back to you shortly.", CircleCheck]
        : status.kind === "opened"
          ? [
              TEXT.openedTitle,
              `Your request is ready in your email app, addressed to ${email}. Please press Send there to complete it. If nothing opened, email us directly at ${email}.`,
              MailCheck,
            ]
          : [
              TEXT.failedTitle,
              `Please email your requirements directly to ${email}, or message us on WhatsApp. We will get back to you shortly.`,
              CircleAlert,
            ];
    return (
      <div>
        {heading}
        <div role="status" aria-live="polite">
          <Callout tone={ok ? "success" : "error"} className="p-6">
            <Icon aria-hidden className={ok ? "text-success" : "text-error"} size={24} />
            <div>
              <p className="text-[15px] font-semibold text-ink">{title}</p>
              <p className="mt-2 text-body">{body}</p>
            </div>
          </Callout>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-outline" onClick={startOver}>
            Start a new request
          </button>
          {onClose ? (
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Close
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  const submitting = status.kind === "submitting";
  const id = (k: string) => `${uid}-${k}`;

  return (
    <form ref={formRef} noValidate onSubmit={submit} aria-busy={submitting}>
      {heading}

      {/* Request type (segmented control) */}
      <div role="radiogroup" aria-label="Request type" className="grid grid-cols-2 overflow-hidden rounded-sm border border-line">
        {(["general", "quote"] as const).map((t) => {
          const selected = t === type;
          const Icon = t === "quote" ? FileText : MessagesSquare;
          return (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setType(t);
                revalidate({ type: t });
              }}
              onKeyDown={(e) => {
                if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  const next = t === "general" ? "quote" : "general";
                  setType(next);
                  revalidate({ type: next });
                  (e.currentTarget.parentElement?.querySelector(`[data-type="${next}"]`) as HTMLElement | null)?.focus();
                }
              }}
              data-type={t}
              className={cn(
                "flex min-h-11 items-center justify-center gap-2 px-3 text-sm font-semibold transition-colors",
                selected ? "bg-primary text-white" : "bg-white text-ink hover:bg-primary/5",
                t === "quote" && "border-l border-line",
              )}
            >
              <Icon aria-hidden size={18} />
              {requestTypeLabel[t]}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 tablet:grid-cols-2">
        <Field id={id("name")} label="Full Name *" error={errors.name}>
          <input
            id={id("name")}
            data-field="name"
            className="field"
            autoComplete="name"
            autoCapitalize="words"
            value={fields.name}
            onChange={(e) => update("name")(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id("name")}-err` : undefined}
          />
        </Field>
        <Field id={id("company")} label="Company Name (optional)">
          <input
            id={id("company")}
            data-field="company"
            className="field"
            autoComplete="organization"
            autoCapitalize="words"
            value={fields.company}
            onChange={(e) => update("company")(e.target.value)}
          />
        </Field>
        <Field id={id("email")} label="Email Address *" error={errors.email}>
          <input
            id={id("email")}
            data-field="email"
            type="email"
            inputMode="email"
            className="field"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email")(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id("email")}-err` : undefined}
          />
        </Field>
        <Field id={id("mobile")} label="Mobile Number *" error={errors.mobile}>
          <input
            id={id("mobile")}
            data-field="mobile"
            type="tel"
            inputMode="tel"
            className="field"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={fields.mobile}
            onChange={(e) => update("mobile")(e.target.value)}
            aria-invalid={!!errors.mobile}
            aria-describedby={errors.mobile ? `${id("mobile")}-err` : undefined}
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field id={id("product")} label="Product of Interest *" error={errors.product}>
          <select
            id={id("product")}
            data-field="product"
            className={cn("field", !product && "text-muted")}
            value={product ?? ""}
            onChange={(e) => {
              const v = (e.target.value || undefined) as ProductInterest | undefined;
              setProduct(v);
              revalidate({ product: v });
            }}
            aria-invalid={!!errors.product}
            aria-describedby={errors.product ? `${id("product")}-err` : undefined}
          >
            <option value="" disabled>
              Select a product
            </option>
            {productInterests.map((p) => (
              <option key={p.value} value={p.value} className="text-ink">
                {p.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {quote ? (
        <>
          <div className="mt-4 grid grid-cols-1 gap-4 tablet:grid-cols-2">
            <Field id={id("quantity")} label="Required Quantity *" error={errors.quantity}>
              <input
                id={id("quantity")}
                data-field="quantity"
                inputMode="decimal"
                className="field"
                value={fields.quantity}
                // Same input filter as the Flutter form: digits, "." and ",".
                onChange={(e) => update("quantity")(e.target.value.replace(/[^\d.,]/g, ""))}
                aria-invalid={!!errors.quantity}
                aria-describedby={errors.quantity ? `${id("quantity")}-err` : undefined}
              />
            </Field>
            <Field id={id("unit")} label="Unit of Measurement *" error={errors.unit}>
              <select
                id={id("unit")}
                data-field="unit"
                className={cn("field", !unit && "text-muted")}
                value={unit ?? ""}
                onChange={(e) => {
                  const v = (e.target.value || undefined) as QuantityUnit | undefined;
                  setUnit(v);
                  revalidate({ unit: v });
                }}
                aria-invalid={!!errors.unit}
                aria-describedby={errors.unit ? `${id("unit")}-err` : undefined}
              >
                <option value="" disabled>
                  Select unit
                </option>
                {quantityUnits.map((u) => (
                  <option key={u} value={u} className="text-ink">
                    {u}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <div className="mt-4">
            <Field id={id("delivery")} label="Delivery Location *" error={errors.delivery}>
              <input
                id={id("delivery")}
                data-field="delivery"
                className="field"
                autoCapitalize="words"
                placeholder="City, port or country"
                value={fields.delivery}
                onChange={(e) => update("delivery")(e.target.value)}
                aria-invalid={!!errors.delivery}
                aria-describedby={errors.delivery ? `${id("delivery")}-err` : undefined}
              />
            </Field>
          </div>
        </>
      ) : null}

      <div className="mt-4">
        <Field
          id={id("message")}
          label={quote ? "Message / Requirements (optional)" : "Message / Requirements *"}
          error={errors.message}
          counter={`${fields.message.length}/2000`}
        >
          <textarea
            id={id("message")}
            data-field="message"
            className="field min-h-[104px] resize-y"
            rows={4}
            maxLength={2000}
            autoCapitalize="sentences"
            value={fields.message}
            onChange={(e) => update("message")(e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${id("message")}-err` : undefined}
          />
        </Field>
      </div>

      {status.kind === "sendFailed" ? (
        <div role="alert" className="mt-4">
          <Callout tone="error" className="p-4">
            <CircleAlert aria-hidden className="shrink-0 text-error" size={22} />
            <p>{status.network ? TEXT.sendFailedNetwork : TEXT.sendFailedRejected}</p>
          </Callout>
        </div>
      ) : null}

      <div className="mt-4">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? (
            <Loader2 aria-hidden size={18} className="animate-spin" />
          ) : (
            <Send aria-hidden size={18} />
          )}
          {quote ? "Request a Quote" : "Send Enquiry"}
        </button>
        <p className="mt-3 text-[13px] text-muted">
          {templateId
            ? "Your request will be sent directly to our team."
            : `Your email app will open with this message ready to send to ${company.enquiryEmail}.`}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  counter,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  counter?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
      </label>
      {children}
      <div className="flex justify-between gap-3">
        {error ? (
          <p id={`${id}-err`} className="mt-1.5 text-[13px] text-error">
            {error}
          </p>
        ) : (
          <span />
        )}
        {counter ? <span className="mt-1.5 text-xs text-muted">{counter}</span> : null}
      </div>
    </div>
  );
}

export function Callout({
  tone,
  className,
  children,
}: {
  tone: "success" | "error";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-md border-l-[3px]",
        tone === "success" ? "border-success bg-success/6" : "border-error bg-error/6",
        className,
      )}
    >
      {children}
    </div>
  );
}
