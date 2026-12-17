import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitContactAction } from "@/app/contact/actions";
import { submitQuoteAction } from "@/app/bulk-custom/actions";
import { productService } from "@/lib/product-service";

const initial = { status: "idle" } as const;

function enquiry(fields: Record<string, string> = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    name: "Test Buyer",
    email: "buyer@example.com",
    phone: "+2347000000000",
    subject: "Catalogue enquiry",
    message: "Test enquiry",
    deliveryState: "Abuja",
    ...fields,
  }))
    data.set(key, value);
  return data;
}

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "");
  vi.stubEnv("DLK_ENQUIRY_FROM", "");
  vi.stubEnv("NEXT_PUBLIC_DLK_WHATSAPP_NUMBER", "2347039863757");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("enquiry delivery", () => {
  it("prepares a WhatsApp quote with canonical cart names and quantities", async () => {
    const product = (await productService.getProducts())[0];
    const response = await submitQuoteAction(
      initial,
      enquiry({
        cartItems: JSON.stringify([{ slug: product.slug, quantity: 12 }]),
        channel: "whatsapp",
      })
    );
    expect(response.status).toBe("ready");
    const url = new URL(response.whatsappUrl!);
    expect(url.pathname).toBe("/2347039863757");
    expect(url.searchParams.get("text")).toContain(product.name + " × 12");
  });

  it("rejects invalid cart entries and contact fields", async () => {
    const result = await submitQuoteAction(
      initial,
      enquiry({
        cartItems: JSON.stringify([{ slug: "nonexistent", quantity: 1 }]),
      })
    );
    expect(result.fieldErrors?.cartItems).toBeTruthy();
    const contact = await submitContactAction(
      initial,
      enquiry({ email: "bad" })
    );
    expect(contact.fieldErrors?.email).toBeTruthy();
  });

  it("requires actual provider acceptance and retains the draft when unavailable", async () => {
    const fallback = await submitContactAction(initial, enquiry());
    expect(fallback.status).toBe("ready");
    vi.stubEnv("RESEND_API_KEY", "mock-key");
    vi.stubEnv("DLK_ENQUIRY_FROM", "DLK <mock@example.com>");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("{}", { status: 200 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "mock-id" }), { status: 200 })
      );
    vi.stubGlobal("fetch", fetchMock);
    expect((await submitContactAction(initial, enquiry())).status).toBe(
      "ready"
    );
    expect((await submitContactAction(initial, enquiry())).status).toBe(
      "success"
    );
    expect(
      (await submitContactAction(initial, enquiry({ channel: "whatsapp" })))
        .status
    ).toBe("ready");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
