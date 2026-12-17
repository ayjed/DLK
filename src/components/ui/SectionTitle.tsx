import type { ReactNode } from "react";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
};

/**
 * Uppercase Archivo 700 section heading with optional subtitle and right-aligned action.
 */
export function SectionTitle({
  title,
  subtitle,
  action,
  dark = false,
  className = "",
}: SectionTitleProps) {
  return (
    <div
      className={`mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between md:mb-8 ${className}`}
    >
      <div>
        <h2
          className={`font-display text-[15px] font-bold uppercase tracking-[0.14em] md:text-base ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {subtitle ? (
          <p
            className={`mt-1 text-sm ${
              dark ? "text-mute-dark" : "text-mute"
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
