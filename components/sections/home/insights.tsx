import Link from "next/link";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/sections/shared/article-card";
import { articles } from "@/lib/data";

export function Insights() {
  return (
    <section className="border-t border-[#eef4f8] bg-white">
      <div className="mx-auto max-w-[1160px] px-6 py-22 sm:px-8">
        <Reveal
          step={0}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div className="max-w-[600px]">
            <Eyebrow>Insights</Eyebrow>
            <h2 className="mt-3.5 font-display text-[clamp(30px,4vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] text-charcoal">
              Thinking out loud
            </h2>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/blog">All articles →</Link>
          </Button>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <ArticleCard key={a.slug} article={a} step={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
