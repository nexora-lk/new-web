import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/animation/reveal";
import { ImageFrame } from "@/components/shared/image-frame";
import { CheckMark } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import { caseStudies, getCaseStudy } from "@/lib/data";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const item = getCaseStudy(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.result,
  };
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const item = getCaseStudy(slug);
  if (!item) notFound();

  const facts = [
    { label: "Client", value: item.client },
    { label: "Timeline", value: item.timeline },
    { label: "Scope", value: item.scope },
  ];

  const sections = [
    { title: "The challenge", copy: item.challenge },
    { title: "Our approach", copy: item.approach },
    { title: "The outcome", copy: item.outcome },
  ];

  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-24 pt-14 sm:px-8">
          <Button asChild variant="ghost" size="link">
            <Link href="/#work">← Back to work</Link>
          </Button>

          <Reveal step={0} className="mt-9 max-w-[780px]">
            <span className="font-display text-[11.5px] font-bold uppercase tracking-[0.13em] text-brand">
              {item.tag}
            </span>
            <h1 className="mt-3.5 font-display text-[clamp(32px,5vw,42px)] font-bold leading-[1.15] tracking-[-0.015em] text-charcoal">
              {item.title}
            </h1>
          </Reveal>

          <Reveal step={1} className="mt-8 flex flex-wrap gap-8 sm:gap-14">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <span className="font-display text-[11.5px] font-bold uppercase tracking-[0.14em] text-faint">
                  {f.label}
                </span>
                <span className="font-sans text-[15px] font-semibold text-charcoal">
                  {f.value}
                </span>
              </div>
            ))}
          </Reveal>

          <Reveal step={2} className="mt-11">
            <ImageFrame
              src={item.src}
              alt={item.title}
              sizeClassName="h-[240px] sm:h-[360px] lg:h-[460px]"
              radius={22}
              priority
              sizes="(max-width: 1160px) 100vw, 1160px"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 items-start gap-10 sm:mt-15 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal step={0} className="flex flex-col gap-9">
              {sections.map((s) => (
                <div key={s.title}>
                  <h2 className="m-0 font-display text-[24px] font-semibold text-charcoal">
                    {s.title}
                  </h2>
                  <p className="mt-3 font-sans text-[16px] leading-[1.75] text-body">
                    {s.copy}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal
              step={1}
              className="rounded-[20px] bg-surface-alt p-8 lg:sticky lg:top-[104px]"
            >
              <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-brand">
                Results
              </span>
              <div className="mt-5 flex flex-col gap-4">
                {item.highlights.map((h) => (
                  <span key={h} className="flex items-start gap-[11px]">
                    <CheckMark className="mt-1 h-3.5 w-3.5 flex-none text-brand" />
                    <span className="font-sans text-[15px] font-semibold leading-[1.5] text-charcoal">
                      {h}
                    </span>
                  </span>
                ))}
              </div>
              <Button asChild size="block" className="mt-7">
                <Link href="/contact">Discuss a similar project</Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
