import Link from "next/link";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ImageFrame } from "@/components/shared/image-frame";
import { CheckMark } from "@/components/shared/icons";
import { caseStudies } from "@/lib/data";

export function CaseStudies() {
  return (
    <section id="work" className="scroll-mt-20 bg-surface-alt">
      <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-24">
        <Reveal step={0} className="max-w-[600px]">
          <Eyebrow>Selected work</Eyebrow>
          <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
            Work we&apos;re proud to explain
          </h2>
          <p className="mt-4 font-sans text-[16.5px] leading-[1.65] text-muted">
            Sample engagements — drop in your own case studies and photography.
          </p>
        </Reveal>

        <div className="mt-[52px] grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <Reveal
              key={cs.slug}
              step={i}
              className="group flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-4 pb-[26px] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_20px_40px_rgba(51,80,100,0.11)]"
            >
              <Link
                href={`/work/${cs.slug}`}
                className="flex flex-col gap-3.5"
              >
                <ImageFrame
                  src={cs.src}
                  alt={cs.title}
                  sizeClassName="h-[200px] sm:h-[220px]"
                  radius={12}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="flex flex-col gap-2.5 px-2.5 pt-1.5">
                  <span className="font-display text-[11.5px] font-bold uppercase tracking-[0.13em] text-brand">
                    {cs.tag}
                  </span>
                  <h3 className="m-0 font-display text-[19px] font-semibold leading-[1.35] text-charcoal">
                    {cs.title}
                  </h3>
                  <span className="flex items-center gap-2">
                    <CheckMark className="h-[13px] w-[13px] text-brand" />
                    <span className="font-sans text-[13.5px] font-semibold text-charcoal">
                      {cs.result}
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
