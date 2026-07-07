import Image from "next/image";

import { cn } from "@/lib/utils";

type ImageFrameProps = {
  src: string;
  alt: string;
  /**
   * Responsive sizing utilities for the frame.
   * - rounded: height classes, e.g. "h-[300px] sm:h-[380px] lg:h-[440px]"
   * - circle: square size classes, e.g. "size-[132px] sm:size-[168px]"
   */
  sizeClassName: string;
  radius?: number;
  shape?: "rounded" | "circle";
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * The production equivalent of the design's <image-slot>: a responsive,
 * rounded frame that crops a next/image to cover. Sizing is driven by
 * Tailwind utilities so it adapts across xs → xl breakpoints.
 */
export function ImageFrame({
  src,
  alt,
  sizeClassName,
  radius = 16,
  shape = "rounded",
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw",
  className,
}: ImageFrameProps) {
  const circle = shape === "circle";
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface-alt",
        circle ? "rounded-full" : "w-full",
        sizeClassName,
        className,
      )}
      style={circle ? undefined : { borderRadius: radius }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
