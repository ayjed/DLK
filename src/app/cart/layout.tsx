import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Cart | DLK Clothing Signatures",
  description: "Review items in your DLK Clothing Signatures cart or request a bulk quote.",
  alternates: { canonical: "/cart" },
};

export default function CartLayout({ children }: { children: ReactNode }) {
  return children;
}
