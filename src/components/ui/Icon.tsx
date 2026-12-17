import type { LucideIcon, LucideProps } from "lucide-react";

type IconProps = LucideProps & {
  icon: LucideIcon;
};

/**
 * Thin wrapper over lucide-react icons with consistent default sizing and stroke width.
 */
export function Icon({
  icon: LucideComponent,
  size = 20,
  strokeWidth = 1.75,
  className = "",
  ...props
}: IconProps) {
  return (
    <LucideComponent
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    />
  );
}
