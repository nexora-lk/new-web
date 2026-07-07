import Link from "next/link";

import { Reveal } from "@/components/animation/reveal";
import { Button } from "@/components/ui/button";
import { CheckMark } from "@/components/shared/icons";

type CtaBandProps = {
  title: string;
  copy: string;
  cta: string;
  href?: string;
};

/** Dark charcoal call-to-action band with a faint watermark check. */
export function CtaBand({ title, copy, cta, href = "/contact" }: CtaBandProps) {
  return (
    <Reveal
      step={0}
      className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[20px] bg-charcoal px-6 py-10 sm:gap-10 sm:rounded-[26px] sm:px-16 sm:py-14"
    >
      <CheckMark
        className="pointer-events-none absolute -right-10 -top-16 h-[300px] w-[300px] text-brand-bright opacity-10"
        strokeWidth={2.2}
      />
      <div className="relative flex max-w-[560px] flex-col gap-3">
        <h2 className="m-0 font-display text-[clamp(28px,4vw,36px)] font-bold leading-[1.15] tracking-[-0.01em] text-white">
          {title}
        </h2>
        <p className="m-0 font-sans text-[16px] leading-[1.6] text-[#c9cfd6]">
          {copy}
        </p>
      </div>
      <Button asChild variant="onDark" size="lg" className="relative">
        <Link href={href}>{cta}</Link>
      </Button>
    </Reveal>
  );
}
