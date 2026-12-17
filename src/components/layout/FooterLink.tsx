"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

export function FooterLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      scroll={false}
      onNavigate={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
    />
  );
}
