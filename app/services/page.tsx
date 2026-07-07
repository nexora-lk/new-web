import type { Metadata } from "next";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { CtaBand } from "@/components/shared/cta-band";
import { Badge } from "@/components/ui/badge";
import { services, engagementModels } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Seven disciplines, one accountable team — custom software, web & mobile, cloud, AI, consulting, design, and managed IT.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-20">
          <Reveal step={0} className="max-w-[680px]">
            <Eyebrow>Services</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(34px,5vw,46px)] font-bold leading-[1.1] tracking-[-0.02em] text-charcoal">
              Everything you need to ship, run, and grow.
            </h1>
            <p className="mt-5 font-sans text-[17px] leading-[1.7] text-muted">
              Seven disciplines, one accountable team. Pick what you need today —
              the rest is there when you grow into it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-12 sm:px-8 sm:pb-18">
          {services.map((svc) => (
            <Reveal
              key={svc.num}
              step={0}
              className="grid grid-cols-1 gap-6 rounded-[14px] border-t border-line px-7 py-[34px] transition-colors duration-[250ms] hover:bg-[#f6fafc] lg:grid-cols-[90px_1.1fr_1fr] lg:gap-9"
            >
              <span className="font-display text-[15px] font-bold text-brand-bright">
                {svc.num}
              </span>
              <div>
                <h3 className="m-0 font-display text-[22px] font-semibold text-charcoal">
                  {svc.title}
                </h3>
                <p className="mt-2.5 font-sans text-[15px] leading-[1.65] text-muted">
                  {svc.blurb}
                </p>
              </div>
              <div className="flex flex-wrap content-start gap-2 lg:justify-end">
                {svc.chips.map((chip) => (
                  <Badge key={chip} variant="chip" className="h-fit">
                    {chip}
                  </Badge>
                ))}
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-22">
          <Reveal step={0} className="max-w-[600px]">
            <Eyebrow>Engagement models</Eyebrow>
            <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
              Three ways to work together
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {engagementModels.map((m, i) => (
              <Reveal
                key={m.title}
                step={i}
                className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(51,80,100,0.09)]"
              >
                <h3 className="m-0 font-display text-[20px] font-semibold text-charcoal">
                  {m.title}
                </h3>
                <p className="m-0 font-sans text-[14.5px] leading-[1.65] text-muted">
                  {m.copy}
                </p>
                <div className="mt-auto border-t border-[#eef4f8] pt-4">
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.13em] text-brand">
                    Best for
                  </span>
                  <p className="mt-1.5 font-sans text-[14px] font-semibold text-charcoal">
                    {m.best}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
          <CtaBand
            title="Not sure which fits? That's normal."
            copy="A 30-minute call is usually enough to sketch the right shape — no deck, no pressure."
            cta="Book a call"
          />
        </div>
      </section>
    </main>
  );
}
