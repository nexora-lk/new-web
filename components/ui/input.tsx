import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "w-full box-border rounded-[11px] border-[1.5px] border-[#dbe6ee] bg-[#fbfdfe] px-[15px] py-[13px] text-[14.5px] font-medium text-charcoal outline-none transition-colors duration-200 placeholder:text-faint focus:border-brand focus:bg-white",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
