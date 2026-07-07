import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-bold cursor-pointer select-none transition-all duration-[250ms] outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Deep Sky Blue primary CTA
        primary:
          "bg-brand text-white shadow-[var(--shadow-brand)] hover:bg-brand-hover hover:-translate-y-0.5 hover:shadow-[var(--shadow-brand-lg)]",
        // Outlined secondary on light surfaces
        outline:
          "bg-transparent text-charcoal border-[1.5px] border-[#d7e3ec] hover:border-brand hover:text-brand",
        // Outlined on dark surfaces
        outlineOnDark:
          "bg-transparent text-white border-[1.5px] border-white/40 hover:border-brand-bright hover:text-brand-bright",
        // Primary CTA that brightens on hover (used on dark bands)
        onDark:
          "bg-brand text-white shadow-[0_6px_18px_rgba(31,165,247,0.3)] hover:bg-brand-bright hover:-translate-y-0.5",
        ghost:
          "bg-transparent text-brand hover:text-brand-hover hover:underline underline-offset-2 p-0",
      },
      size: {
        default: "rounded-[11px] px-7 py-[15px] text-[15px]",
        sm: "rounded-[10px] px-[22px] py-3 text-[14px]",
        lg: "rounded-[11px] px-[30px] py-4 text-[15px]",
        block: "w-full rounded-[11px] py-4 text-[15px]",
        link: "text-[14px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
