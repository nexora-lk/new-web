import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/shared/eyebrow";

export default function NotFound() {
  return (
    <main className="bg-white">
      <div className="mx-auto flex min-h-[60vh] max-w-[1160px] flex-col items-start justify-center px-6 py-24 sm:px-8">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-4 font-display text-[clamp(34px,5vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-charcoal">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 max-w-[440px] font-sans text-[16.5px] leading-[1.7] text-muted">
          The link may be broken or the page may have moved. Let&apos;s get you
          back on track.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </main>
  );
}
