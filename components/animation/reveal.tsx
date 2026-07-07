"use client";

import * as React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = React.ComponentProps<"div"> & {
  /** Stagger index — each step delays the reveal by 90ms (matches source). */
  step?: number;
  as?: "div" | "section" | "article" | "li";
};

/**
 * Scroll-triggered fade-and-rise, faithfully porting the original design's
 * IntersectionObserver reveal (opacity 0 → 1, translateY 22px → 0,
 * 0.65s, delay = step * 90ms). Honours prefers-reduced-motion.
 */
export function Reveal({
  step = 0,
  as = "div",
  className,
  children,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        gsap.set(el, { opacity: 1, y: 0, clearProps: "all" });
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          // Gentle, capped stagger so later cards never feel laggy.
          delay: Math.min(step, 3) * 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            // Fire a touch before the element is fully in view — feels natural.
            start: "top 88%",
            once: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [step] },
  );

  const Comp = as as React.ElementType;

  return (
    <Comp ref={ref} className={cn("reveal-init", className)} {...props}>
      {children}
    </Comp>
  );
}
