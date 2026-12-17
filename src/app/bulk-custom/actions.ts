"use server";

export type QuoteFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function submitQuoteAction(
  _prevState: QuoteFormState,
  formData: FormData
): Promise<QuoteFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const organisation = String(formData.get("organisation") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const quantityRaw = String(formData.get("quantity") ?? "").trim();
  const deliveryState = String(formData.get("deliveryState") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: Record<string, string> = {};

  if (!name) fieldErrors.name = "Enter your full name.";
  if (!organisation)
    fieldErrors.organisation = "Enter your organisation or company name.";
  if (!email || !email.includes("@"))
    fieldErrors.email = "Enter a valid email address.";
  if (!phone || phone.length < 7)
    fieldErrors.phone = "Enter a valid phone number.";
  if (!category) fieldErrors.category = "Select a product category.";
  const quantity = Number(quantityRaw);
  if (!quantityRaw || Number.isNaN(quantity) || quantity < 1) {
    fieldErrors.quantity = "Enter a quantity of at least 1.";
  }
  if (!deliveryState)
    fieldErrors.deliveryState = "Enter the delivery state or location.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  // Phase 10 will wire email/WhatsApp delivery.
  console.info("[QuoteRequest]", {
    name,
    organisation,
    email,
    phone,
    category,
    quantity,
    deliveryState,
    customisation: formData.getAll("customisation"),
    productSlug: String(formData.get("productSlug") ?? ""),
    messageLength: message.length,
  });

  return {
    status: "success",
    message:
      "Quote request received. Our Abuja factory team will review your requirements and follow up by phone or email.",
  };
}
