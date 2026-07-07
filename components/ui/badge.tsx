import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center font-sans font-semibold",
  {
    variants: {
      variant: {
        // Pill used in the tech strip
        pill: "rounded-full border border-line-strong bg-white px-3.5 py-[7px] text-[13px] text-muted",
        // Solid chip used in service capability lists
        chip: "rounded-full bg-surface-alt px-[13px] py-[7px] text-[12.5px] text-charcoal",
      },
    },
    defaultVariants: {
      variant: "pill",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
