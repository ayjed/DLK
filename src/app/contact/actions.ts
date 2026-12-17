"use server";

import {
  deliverEnquiry,
  readField,
  validateEmail,
  validateField,
  validatePhone,
  validationError,
  type EnquiryState,
} from "@/lib/enquiry";

export async function submitContactAction(
  _previous: EnquiryState,
  form: FormData
): Promise<EnquiryState> {
  const name = readField(form, "name");
  const email = readField(form, "email");
  const phone = readField(form, "phone");
  const company = readField(form, "organisation");
  const subject = readField(form, "subject");
  const message = readField(form, "message");
  const errors: Record<string, string> = {};

  validateField(errors, "name", name, "your name", 120);
  validateField(errors, "organisation", company, "organisation", 160, false);
  if (!validateEmail(email)) errors.email = "Enter a valid email address.";
  if (phone && !validatePhone(phone))
    errors.phone = "Enter a valid phone number.";
  validateField(errors, "subject", subject, "a subject", 150);
  validateField(errors, "message", message, "your message", 1500);
  if (Object.keys(errors).length) return validationError(errors);
  if (readField(form, "website"))
    return { status: "error", message: "Unable to process this request." };

  const body = [
    "DLK contact enquiry",
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    company && `Organisation: ${company}`,
    `Subject: ${subject}`,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");
  return deliverEnquiry(
    "contact",
    "DLK website contact enquiry",
    body,
    email,
    readField(form, "channel")
  );
}
