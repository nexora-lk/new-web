import * as React from "react";

/** The brand check mark used throughout the site (from the source SVG path). */
export function CheckMark({
  className,
  strokeWidth = 2.8,
  ...props
}: React.ComponentProps<"svg"> & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M2.5 8.6 6.1 12.2 13.5 3.8"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
