import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Base surface card used across the site — white panel, hairline border,
 * soft rounding. Hover elevation is opt-in per usage via className.
 */
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "border border-line bg-white rounded-2xl",
        className,
      )}
      {...props}
    />
  );
}

export { Card };
