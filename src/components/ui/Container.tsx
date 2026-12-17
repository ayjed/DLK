import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Page container: max-width 1280px, 16px mobile / 24px md+ horizontal padding.
 */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-4 md:px-6 ${className}`}>
      {children}
    </div>
  );
}
