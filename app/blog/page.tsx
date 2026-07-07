import type { Metadata } from "next";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ArticleCard } from "@/components/sections/shared/article-card";
import { articles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes from projects we've shipped — what worked, what didn't, and what we'd do differently.",
};

export default function BlogPage() {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-20">
          <Reveal step={0} className="max-w-[680px]">
            <Eyebrow>Blog</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(34px,5vw,46px)] font-bold leading-[1.1] tracking-[-0.02em] text-charcoal">
              Short reads, no fluff.
            </h1>
            <p className="mt-5 font-sans text-[17px] leading-[1.7] text-muted">
              Field notes from projects we&apos;ve shipped — what worked, what
              didn&apos;t, and what we&apos;d do differently.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-16 pt-2 sm:px-8 sm:pb-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <ArticleCard key={a.slug} article={a} step={i} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
