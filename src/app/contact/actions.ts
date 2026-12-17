"use server";

export type ContactFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function submitContactAction(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Enter your name.";
  if (!email || !email.includes("@"))
    fieldErrors.email = "Enter a valid email address.";
  if (!subject) fieldErrors.subject = "Enter a subject.";
  if (!message) fieldErrors.message = "Enter your message.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  // Phase 10 will wire email/WhatsApp delivery.
  console.info("[ContactMessage]", {
    name,
    email,
    subject,
    messageLength: message.length,
  });

  return {
    status: "success",
    message:
      "Message received. Our team in Lugbe, Abuja will respond by email or phone.",
  };
}
