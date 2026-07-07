import Link from "next/link";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";

export function ServicesOverview() {
  return (
    <section className="bg-surface-alt">
      <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-24">
        <Reveal
          step={0}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div className="max-w-[600px]">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
              One partner, end to end
            </h2>
            <p className="mt-4 font-sans text-[16.5px] leading-[1.65] text-muted">
              From the first roadmap conversation to running production at 3
              a.m. — the same senior team, all the way through.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/services">All services →</Link>
          </Button>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc, i) => (
            <Reveal
              key={svc.num}
              step={i % 4}
              className="group flex min-h-[172px] flex-col gap-2.5 rounded-2xl border border-line bg-white px-6 py-[26px] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[var(--shadow-card)]"
            >
              <Link href="/services" className="flex flex-1 flex-col gap-2.5">
                <span className="font-display text-[12.5px] font-bold tracking-[0.08em] text-brand">
                  {svc.num}
                </span>
                <h3 className="m-0 font-display text-[16.5px] font-semibold leading-[1.3] text-charcoal">
                  {svc.title}
                </h3>
                <p className="m-0 font-sans text-[13.5px] leading-[1.6] text-muted">
                  {svc.short}
                </p>
              </Link>
            </Reveal>
          ))}
          <Reveal
            step={3}
            className="flex min-h-[172px] flex-col justify-between gap-4 rounded-2xl bg-charcoal px-6 py-[26px] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_18px_36px_rgba(40,50,60,0.3)]"
          >
            <Link
              href="/services"
              className="flex flex-1 flex-col justify-between gap-4"
            >
              <span className="font-display text-[22px] font-semibold leading-[1.25] text-white">
                How we work, in plain terms
              </span>
              <span className="font-sans text-[14px] font-bold text-brand-bright">
                See our process →
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
