/**
 * EmailJS REST client (same endpoint and payload as the Flutter senders).
 * The public key is designed to be exposed in the browser; there is no
 * private key in this site. IDs come from NEXT_PUBLIC_* variables, with the
 * live site's values as defaults so behaviour is identical out of the box.
 */
import type { RequestType } from "./enquiry";

const env = (value: string | undefined, fallback = "") =>
  value && value.trim() ? value.trim() : fallback;

export const emailJsConfig = {
  endpoint: "https://api.emailjs.com/api/v1.0/email/send",
  serviceId: env(process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID, "service_f4c0bz7"),
  publicKey: env(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY, "5wurenmq8tsTgHVl2"),
  quoteTemplateId: env(process.env.NEXT_PUBLIC_EMAILJS_QUOTE_TEMPLATE_ID, "template_97dlv44"),
  generalTemplateId: env(process.env.NEXT_PUBLIC_EMAILJS_ENQUIRY_TEMPLATE_ID, "template_je67xjr"),
  /** Careers template: not configured on the live site (empty). */
  careersTemplateId: env(process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID),
  maxResumeBytes:
    Number(env(process.env.NEXT_PUBLIC_EMAILJS_MAX_RESUME_KB, "10240")) * 1024,
};

export const enquiryTemplateId = (type: RequestType): string | null => {
  const id = type === "quote" ? emailJsConfig.quoteTemplateId : emailJsConfig.generalTemplateId;
  return id || null;
};

export const careersConfigured = () =>
  Boolean(emailJsConfig.serviceId && emailJsConfig.careersTemplateId && emailJsConfig.publicKey);

export class EmailJsError extends Error {
  constructor(
    readonly network: boolean,
    detail?: string,
  ) {
    super(detail ?? (network ? "network" : "rejected"));
  }
}

export async function sendEmailJs(
  templateId: string,
  params: Record<string, string>,
  { timeoutMs = 30_000 }: { timeoutMs?: number } = {},
) {
  let response: Response;
  try {
    response = await fetch(emailJsConfig.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: emailJsConfig.serviceId,
        template_id: templateId,
        user_id: emailJsConfig.publicKey,
        template_params: params,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (e) {
    throw new EmailJsError(true, e instanceof Error ? e.name : undefined);
  }
  if (response.status !== 200) {
    throw new EmailJsError(false, `EmailJS ${response.status}: ${await response.text()}`);
  }
}
