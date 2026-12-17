import { createHash } from "node:crypto";
import { SITE_INFO } from "@/data/site";

export type EnquiryState = {
  status: "idle" | "error" | "ready" | "success";
  message?: string;
  fieldErrors?: Record<string, string>;
  draft?: string;
  whatsappUrl?: string;
  emailUrl?: string;
};

export const INITIAL_ENQUIRY_STATE: EnquiryState = { status: "idle" };

export function readField(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function validateField(
  errors: Record<string, string>,
  name: string,
  value: string,
  label: string,
  max: number,
  required = true
) {
  if (!value && required) errors[name] = `Enter ${label}.`;
  else if (value.length > max)
    errors[name] = `${label} must be at most ${max} characters.`;
}

export function validateEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone: string) {
  return (
    /^[+\d()\s.-]+$/.test(phone) && /^\d{7,15}$/.test(phone.replace(/\D/g, ""))
  );
}

export function validationError(
  fieldErrors: Record<string, string>
): EnquiryState {
  return {
    status: "error",
    message: "Please review the highlighted fields.",
    fieldErrors,
  };
}

/** A reply is successful only after the configured email provider accepts it. */
export async function deliverEnquiry(
  kind: "quote" | "contact",
  subject: string,
  body: string,
  replyTo: string,
  channel: string
): Promise<EnquiryState> {
  const whatsapp = (
    process.env.NEXT_PUBLIC_DLK_WHATSAPP_NUMBER || "2347039863757"
  ).replace(/\D/g, "");
  const fallback: EnquiryState = {
    status: "ready",
    message:
      "Your enquiry is ready. Choose WhatsApp or email below, then send it to DLK.",
    draft: body,
    whatsappUrl: `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`,
    emailUrl: `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };

  if (channel === "whatsapp") return fallback;

  const key = process.env.RESEND_API_KEY;
  const from = process.env.DLK_ENQUIRY_FROM;
  const to = process.env.DLK_ENQUIRY_TO || SITE_INFO.email;
  if (!key || !from || !to) return fallback;

  const payload = JSON.stringify({
    from,
    to: [to],
    subject,
    text: body,
    reply_to: replyTo,
  });
  const idempotencyKey = createHash("sha256").update(payload).digest("hex");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `dlk-${kind}-${idempotencyKey}`,
      },
      body: payload,
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok) {
      const result = (await response.json()) as { id?: unknown };
      if (typeof result.id === "string" && result.id) {
        return {
          status: "success",
          message:
            "Your enquiry has been submitted to DLK. Our team will follow up using the details you provided.",
        };
      }
    }
  } catch {
    // Preserve a usable draft if the provider or network is unavailable.
  }

  return {
    ...fallback,
    message:
      "We couldn't confirm delivery through the website. You can still send your enquiry using WhatsApp or email below.",
  };
}
