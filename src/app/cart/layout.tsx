import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = pageMetadata(
  "Cart | DLK Clothing Signatures",
  "Review items in your DLK Clothing Signatures cart or request a bulk quote.",
  "/cart", undefined, false,
);

export default function CartLayout({ children }: { children: ReactNode }) {
  return children;
}
