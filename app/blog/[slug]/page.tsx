import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/animation/reveal";
import { ImageFrame } from "@/components/shared/image-frame";
import { Button } from "@/components/ui/button";
import { articles, getArticle } from "@/lib/data";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-[820px] px-6 pb-24 pt-14 sm:px-8">
          <Button asChild variant="ghost" size="link">
            <Link href="/blog">← All articles</Link>
          </Button>

          <Reveal step={0} className="mt-9">
            <div className="flex items-center gap-2">
              <span className="font-display text-[11.5px] font-bold uppercase tracking-[0.12em] text-brand">
                {article.cat}
              </span>
              <span className="text-[#c6d2dc]">·</span>
              <span className="font-sans text-[13px] font-medium text-faint">
                {article.time}
              </span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(30px,5vw,40px)] font-bold leading-[1.18] tracking-[-0.015em] text-charcoal">
              {article.title}
            </h1>
          </Reveal>

          <Reveal step={1} className="mt-9">
            <ImageFrame
              src={article.src}
              alt={article.title}
              sizeClassName="h-[220px] sm:h-[300px] lg:h-[360px]"
              radius={18}
              priority
              sizes="(max-width: 820px) 100vw, 820px"
            />
          </Reveal>

          <Reveal step={2} className="mt-10 flex flex-col gap-[22px]">
            {article.paragraphs.map((p, i) => (
              <p
                key={i}
                className="m-0 font-sans text-[16.5px] leading-[1.8] text-body"
              >
                {p}
              </p>
            ))}
          </Reveal>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[18px] bg-surface-alt px-6 py-7 sm:px-9 sm:py-8">
            <div>
              <h3 className="m-0 font-display text-[20px] font-semibold text-charcoal">
                Wrestling with this yourself?
              </h3>
              <p className="mt-1.5 font-sans text-[14.5px] text-muted">
                A 30-minute call is free and usually enough to point you the
                right way.
              </p>
            </div>
            <Button asChild size="sm">
              <Link href="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
