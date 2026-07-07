import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full box-border resize-y rounded-[11px] border-[1.5px] border-[#dbe6ee] bg-[#fbfdfe] px-[15px] py-[13px] text-[14.5px] font-medium leading-[1.6] text-charcoal outline-none transition-colors duration-200 placeholder:text-faint focus:border-brand focus:bg-white",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
