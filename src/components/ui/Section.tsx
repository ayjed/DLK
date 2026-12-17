import type { ReactNode } from "react";

type SectionVariant = "light" | "dark" | "fog";

type SectionProps = {
  children: ReactNode;
  variant?: SectionVariant;
  className?: string;
  id?: string;
};

const variantClasses: Record<SectionVariant, string> = {
  light: "bg-paper text-ink",
  dark: "bg-ink text-paper",
  fog: "bg-fog text-ink",
};

/**
 * Page section with standard vertical rhythm (40px mobile / 64px desktop).
 */
export function Section({
  children,
  variant = "light",
  className = "",
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-10 md:py-16 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </section>
  );
}
