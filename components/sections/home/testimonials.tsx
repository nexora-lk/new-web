import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-24">
        <Reveal step={0} className="max-w-[600px]">
          <Eyebrow>What clients say</Eyebrow>
          <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
            Judged by the people we ship for
          </h2>
        </Reveal>

        <div className="mt-[52px] grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              step={i}
              className="flex flex-col gap-[18px] rounded-[18px] border border-line bg-white p-[30px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(51,80,100,0.09)]"
            >
              <span className="font-display text-[46px] font-bold leading-[0.5] text-brand-bright">
                &ldquo;
              </span>
              <p className="m-0 font-sans text-[15.5px] font-medium leading-[1.7] text-charcoal">
                {t.quote}
              </p>
              <div className="mt-auto flex flex-col gap-0.5 border-t border-[#eef4f8] pt-4">
                <span className="font-display text-[14px] font-semibold text-charcoal">
                  {t.name}
                </span>
                <span className="font-sans text-[13px] font-medium text-muted">
                  {t.role}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
