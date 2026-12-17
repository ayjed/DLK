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
import { productService } from "@/lib/product-service";

export async function submitQuoteAction(
  _previous: EnquiryState,
  form: FormData
): Promise<EnquiryState> {
  const name = readField(form, "name");
  const organisation = readField(form, "organisation");
  const email = readField(form, "email");
  const phone = readField(form, "phone");
  const category = readField(form, "category");
  const productSlug = readField(form, "productSlug");
  const deliveryState = readField(form, "deliveryState");
  const message = readField(form, "message");
  const quantity = Number(readField(form, "quantity"));
  const errors: Record<string, string> = {};

  validateField(errors, "name", name, "your name", 120);
  validateField(
    errors,
    "organisation",
    organisation,
    "organisation",
    160,
    false
  );
  if (!validateEmail(email)) errors.email = "Enter a valid email address.";
  if (!validatePhone(phone)) errors.phone = "Enter a valid phone number.";
  validateField(
    errors,
    "deliveryState",
    deliveryState,
    "your delivery location",
    180
  );
  validateField(errors, "message", message, "requirements", 800, false);

  let lines: string[] = [];
  const cartRaw = readField(form, "cartItems");
  if (cartRaw) {
    try {
      const entries: unknown = JSON.parse(cartRaw);
      if (!Array.isArray(entries) || entries.length < 1 || entries.length > 89)
        throw Error("Invalid cart");
      const seen = new Set<string>();
      for (const item of entries) {
        if (
          !item ||
          typeof item.slug !== "string" ||
          seen.has(item.slug) ||
          !Number.isSafeInteger(item.quantity) ||
          item.quantity < 1 ||
          item.quantity > 99999
        )
          throw Error("Invalid item");
        seen.add(item.slug);
        const product = await productService.getProduct(item.slug);
        if (!product) throw Error("Invalid product");
        lines.push(`${product.name} × ${item.quantity}`);
      }
    } catch {
      errors.cartItems =
        "Some selected items are unavailable or invalid. Please review your cart.";
      lines = [];
    }
  } else {
    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99999)
      errors.quantity = "Enter a whole quantity between 1 and 99,999.";
    if (productSlug) {
      const product = await productService.getProduct(productSlug);
      if (!product)
        errors.productSlug =
          "This product is unavailable. Choose a product from the catalogue.";
      else lines.push(`${product.name} × ${quantity}`);
    } else {
      const selected = await productService.getCategoryBySlug(category);
      if (!selected || category === "all-products")
        errors.category = "Choose a product category.";
      else lines.push(`${selected.name} × ${quantity}`);
    }
  }

  if (Object.keys(errors).length) return validationError(errors);
  if (readField(form, "website"))
    return { status: "error", message: "Unable to process this request." };

  const options = [
    "Logo embroidery",
    "Logo print",
    "Custom colours",
    "Custom sizes",
  ];
  const customisation = options.filter((option) =>
    form.getAll("customisation").includes(option)
  );
  const body = [
    "DLK quote request",
    `Name: ${name}`,
    organisation && `Organisation: ${organisation}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Delivery location: ${deliveryState}`,
    "",
    "Requested items:",
    ...lines,
    customisation.length && `Customisation: ${customisation.join(", ")}`,
    message && `Additional details: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");
  return deliverEnquiry(
    "quote",
    "DLK website quote request",
    body,
    email,
    readField(form, "channel")
  );
}
