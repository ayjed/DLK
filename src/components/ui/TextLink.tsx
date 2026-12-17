import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type TextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  dark?: boolean;
  external?: boolean;
};

/**
 * Underlined text link with accessible focus-visible ring.
 */
export function TextLink({
  href,
  children,
  dark = false,
  external = false,
  className = "",
  ...props
}: TextLinkProps) {
  const colorClasses = dark
    ? "text-paper hover:text-mute-dark"
    : "text-ink hover:text-mute";

  const sharedClasses = `inline-flex items-center gap-1 underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 ${colorClasses} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={sharedClasses} {...props}>
      {children}
    </Link>
  );
}
