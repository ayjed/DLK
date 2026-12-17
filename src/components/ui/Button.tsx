import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "light" | "outline-light" | "dark" | "outline-dark";

const variantClasses: Record<ButtonVariant, string> = {
  light:
    "bg-paper text-ink border border-paper hover:bg-transparent hover:text-paper",
  "outline-light":
    "bg-transparent text-paper border border-paper hover:bg-paper hover:text-ink",
  dark: "bg-ink text-paper border border-ink hover:bg-transparent hover:text-ink",
  "outline-dark":
    "bg-transparent text-ink border border-ink hover:bg-ink hover:text-paper",
};

const baseClasses =
  "inline-flex h-11 items-center justify-center rounded-none px-6 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never;
  variant?: ButtonVariant;
  children: ReactNode;
};

type ButtonAsLink = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Primary action button (44px height, 0 radius, 4 variants). Renders a Next.js Link when `href` is provided.
 */
export function Button({
  variant = "dark",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
