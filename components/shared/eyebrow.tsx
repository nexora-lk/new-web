import Image from "next/image";

import { cn } from "@/lib/utils";

/** Small labelled kicker with the Nextora mark — precedes most section headings. */
export function Eyebrow({
  children,
  className,
  tone = "brand",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "brand" | "bright";
}) {
  return (
    <div className={cn("flex items-center gap-[9px]", className)}>
      <Image
        src="/brand/nextora-mark.png"
        alt=""
        width={15}
        height={16}
        className="block h-4 w-[15px] flex-none"
      />
      <span
        className={cn(
          "font-display text-[12.5px] font-semibold uppercase tracking-[0.16em]",
          tone === "brand" ? "text-brand" : "text-brand-bright",
        )}
      >
        {children}
      </span>
    </div>
  );
}
