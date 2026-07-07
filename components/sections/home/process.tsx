import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-24">
        <Reveal step={0} className="max-w-[600px]">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
            No black boxes, no surprises
          </h2>
          <p className="mt-4 font-sans text-[16.5px] leading-[1.65] text-muted">
            Four steps, repeated honestly. You&apos;ll always know what
            we&apos;re doing, why, and what it costs.
          </p>
        </Reveal>

        <div className="relative mt-[60px]">
          <div className="absolute left-6 right-6 top-[23px] hidden h-[2px] bg-[repeating-linear-gradient(90deg,#d7e5ef_0_8px,transparent_8px_16px)] lg:block" />
          <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.num} step={i} className="flex flex-col gap-3.5">
                <span className="flex size-12 items-center justify-center rounded-full border-2 border-brand bg-white font-display text-[16px] font-bold text-brand">
                  {step.num}
                </span>
                <h3 className="mt-1 font-display text-[19px] font-semibold text-charcoal">
                  {step.title}
                </h3>
                <p className="m-0 font-sans text-[14.5px] leading-[1.65] text-muted">
                  {step.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
