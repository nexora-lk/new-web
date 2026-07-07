import Link from "next/link";

import { Reveal } from "@/components/animation/reveal";
import type { Article } from "@/lib/types";

export function ArticleCard({ article, step = 0 }: { article: Article; step?: number }) {
  return (
    <Reveal
      step={step}
      as="article"
      className="group flex flex-col gap-[13px] rounded-[18px] border border-line p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#bfe4fb] hover:shadow-[0_16px_34px_rgba(51,80,100,0.09)]"
    >
      <Link href={`/blog/${article.slug}`} className="flex flex-1 flex-col gap-[13px]">
        <div className="flex items-center gap-2">
          <span className="font-display text-[11.5px] font-bold uppercase tracking-[0.12em] text-brand">
            {article.cat}
          </span>
          <span className="text-[#c6d2dc]">·</span>
          <span className="font-sans text-[12.5px] font-medium text-faint">
            {article.time}
          </span>
        </div>
        <h3 className="m-0 font-display text-[18.5px] font-semibold leading-[1.35] text-charcoal">
          {article.title}
        </h3>
        <p className="m-0 font-sans text-[14px] leading-[1.65] text-muted">
          {article.excerpt}
        </p>
        <span className="mt-auto font-sans text-[14px] font-bold text-charcoal">
          Read →
        </span>
      </Link>
    </Reveal>
  );
}
