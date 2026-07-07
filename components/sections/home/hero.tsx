import Link from "next/link";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ImageFrame } from "@/components/shared/image-frame";
import { CheckMark } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import { heroTicks, SITE } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -right-40 -top-52 h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(62,186,255,0.15)_0%,rgba(62,186,255,0)_65%)]" />
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-14 sm:gap-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[72px]">
        <Reveal step={0}>
          <Eyebrow>{SITE.tagline}</Eyebrow>
          <h1 className="mt-[18px] font-display text-[clamp(38px,6vw,54px)] font-bold leading-[1.08] tracking-[-0.02em] text-charcoal">
            Software that moves your business{" "}
            <span className="text-brand">forward.</span>
          </h1>
          <p className="mt-[22px] max-w-[470px] font-sans text-[18px] leading-[1.7] text-muted">
            {SITE.description}
          </p>
          <div className="mt-[34px] flex flex-wrap gap-[14px]">
            <Button asChild size="lg">
              <Link href="/contact">Start a project</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">Explore services →</Link>
            </Button>
          </div>
          <div className="mt-[42px] flex flex-wrap gap-[22px]">
            {heroTicks.map((tick) => (
              <span key={tick} className="flex items-center gap-2">
                <CheckMark className="h-[13px] w-[13px] text-brand" />
                <span className="font-sans text-[13.5px] font-semibold text-muted">
                  {tick}
                </span>
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal step={1} className="relative">
          <ImageFrame
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
            alt="Nextora team collaborating"
            sizeClassName="h-[280px] xs:h-[340px] sm:h-[400px] lg:h-[440px]"
            radius={22}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute bottom-5 left-3 flex animate-ntx-float items-center gap-[13px] rounded-[14px] border border-line-strong bg-white py-3 pl-3 pr-4 shadow-[var(--shadow-float)] sm:bottom-9 sm:-left-6 sm:py-[14px] sm:pl-[15px] sm:pr-5">
            <span className="flex size-9 flex-none items-center justify-center rounded-full bg-[#eaf7ff]">
              <CheckMark
                className="h-4 w-4 text-brand"
                strokeWidth={2.6}
              />
            </span>
            <span>
              <strong className="block font-display text-[14.5px] font-semibold text-charcoal">
                Demo every Friday
              </strong>
              <span className="mt-0.5 block font-sans text-[12.5px] font-medium text-muted">
                Delivery you can see
              </span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
