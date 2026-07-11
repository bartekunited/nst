import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** kept for API compatibility, no longer used */
  speed?: number;
  /** kept for API compatibility, no longer used */
  blur?: number;
  className?: string;
};

/**
 * Static background wrapper. Previously applied scroll-linked translate + blur,
 * but that caused visible banding / jitter on scroll, so it now just positions
 * the layer absolutely with no scroll listeners or filters.
 */
export function Parallax({ children, className = "" }: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {children}
    </div>
  );
}
