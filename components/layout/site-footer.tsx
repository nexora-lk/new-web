import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { navLinks, footerServices, SITE } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e0eaf2] bg-surface-alt">
      <div className="mx-auto max-w-[1160px] px-6 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
          <div className="flex flex-col items-start gap-[18px]">
            <Image
              src="/brand/nextora-logo.png"
              alt="Nextora"
              width={1834}
              height={676}
              className="block h-7 w-auto"
              style={{ width: "auto" }}
            />
            <p className="m-0 max-w-[300px] font-sans text-[14px] leading-[1.65] text-muted">
              Design, build, run — software for companies that mean it.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-faint">
              Pages
            </span>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-left font-sans text-[14px] font-semibold text-charcoal transition-colors hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-faint">
              Services
            </span>
            {footerServices.map((fs) => (
              <Link
                key={fs}
                href="/services"
                className="text-left font-sans text-[14px] font-semibold text-charcoal transition-colors hover:text-brand"
              >
                {fs}
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-faint">
              Contact
            </span>
            <a
              href={`mailto:${SITE.email}`}
              className="font-sans text-[15px] font-bold text-brand hover:underline"
            >
              {SITE.email}
            </a>
            <span className="font-sans text-[13.5px] leading-[1.6] text-muted">
              We reply within one business day.
            </span>
            <Button asChild size="sm" className="mt-1.5">
              <Link href="/contact">Start a project</Link>
            </Button>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#dfe9f1] py-[22px]">
          <span className="font-sans text-[13px] font-medium text-faint">
            © {new Date().getFullYear()} Nextora. All rights reserved.
          </span>
          <div className="flex gap-[22px]">
            <span className="cursor-pointer font-sans text-[13px] font-semibold text-muted transition-colors hover:text-brand">
              Privacy
            </span>
            <span className="cursor-pointer font-sans text-[13px] font-semibold text-muted transition-colors hover:text-brand">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
