import type { Metadata } from "next";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ImageFrame } from "@/components/shared/image-frame";
import { CheckMark } from "@/components/shared/icons";
import { CtaBand } from "@/components/shared/cta-band";
import { values, team } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "A small company with a serious engineering habit — senior teams, working software every week, and plain answers about cost and risk.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-10 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <Reveal step={0} className="max-w-[760px]">
            <Eyebrow>About Nextora</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(34px,5vw,46px)] font-bold leading-[1.12] tracking-[-0.02em] text-charcoal">
              A small company with a serious engineering habit.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-6 pb-16 sm:gap-16 sm:px-8 sm:pb-24 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal step={0} className="flex flex-col gap-5">
            <p className="m-0 font-sans text-[16.5px] leading-[1.75] text-muted">
              Nextora started with a simple frustration: enterprise software
              projects that took quarters to show anything, and agencies that
              disappeared after launch.
            </p>
            <p className="m-0 font-sans text-[16.5px] leading-[1.75] text-muted">
              So we built the company we wanted to hire — small senior teams,
              working software every week, and plain answers about cost and
              risk. Today we design, build, and run systems for companies from
              first-round startups to listed enterprises.
            </p>
            <p className="m-0 font-display text-[17px] font-semibold leading-[1.6] text-charcoal">
              If we can&apos;t explain it simply, we don&apos;t ship it.
            </p>
          </Reveal>
          <Reveal step={1}>
            <ImageFrame
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80"
              alt="The Nextora team at work"
              sizeClassName="h-[280px] sm:h-[360px] lg:h-[400px]"
              radius={22}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-22">
          <Reveal step={0} className="max-w-[600px]">
            <Eyebrow>What we value</Eyebrow>
            <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
              Four rules we actually keep
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                step={i}
                className="flex flex-col gap-3 rounded-2xl border border-line bg-white px-6 py-[26px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(51,80,100,0.09)]"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-[#eaf7ff]">
                  <CheckMark className="h-4 w-4 text-brand" strokeWidth={2.6} />
                </span>
                <h3 className="m-0 font-display text-[17px] font-semibold text-charcoal">
                  {v.title}
                </h3>
                <p className="m-0 font-sans text-[13.5px] leading-[1.6] text-muted">
                  {v.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-24">
          <Reveal step={0} className="max-w-[600px]">
            <Eyebrow>The team</Eyebrow>
            <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
              The people you&apos;ll actually work with
            </h2>
          </Reveal>
          <div className="mt-[52px] grid grid-cols-2 gap-7 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal
                key={m.name}
                step={i}
                className="flex flex-col items-center gap-4 text-center"
              >
                <ImageFrame
                  src={m.src}
                  alt={m.name}
                  sizeClassName="size-[128px] sm:size-[150px] lg:size-[168px]"
                  shape="circle"
                  sizes="(max-width: 640px) 128px, 168px"
                />
                <div>
                  <h3 className="m-0 font-display text-[17px] font-semibold text-charcoal">
                    {m.name}
                  </h3>
                  <p className="mt-[5px] font-sans text-[13.5px] font-medium text-muted">
                    {m.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-16 pt-2 sm:px-8 sm:pb-24">
          <CtaBand
            title="We're always looking for kind, senior people."
            copy="Engineers, designers, and delivery leads who like plain language and shipped work."
            cta="Say hello"
          />
        </div>
      </section>
    </main>
  );
}
