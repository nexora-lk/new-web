import type { Metadata } from "next";

import { Reveal } from "@/components/animation/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ContactForm } from "@/components/contact-form";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you're building. A short note is enough — we'll come back with questions worth answering, usually the same day.",
};

const details = [
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Response time", value: "Within one business day" },
  {
    label: "Where we work",
    value: "Remote-first, with teams across four time zones",
  },
];

export default function ContactPage() {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-10 px-6 pb-16 pt-14 sm:gap-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-[72px]">
          <Reveal step={0}>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(34px,5vw,44px)] font-bold leading-[1.12] tracking-[-0.02em] text-charcoal">
              Tell us what you&apos;re building.
            </h1>
            <p className="mt-5 max-w-[440px] font-sans text-[16.5px] leading-[1.7] text-muted">
              A short note is enough — we&apos;ll come back with questions worth
              answering, usually the same day.
            </p>
            <div className="mt-11 flex flex-col gap-6">
              {details.map((d) => (
                <div key={d.label} className="flex flex-col gap-1">
                  <span className="font-display text-[11.5px] font-bold uppercase tracking-[0.14em] text-faint">
                    {d.label}
                  </span>
                  {d.href ? (
                    <a
                      href={d.href}
                      className="font-sans text-[17px] font-bold text-brand hover:underline"
                    >
                      {d.value}
                    </a>
                  ) : (
                    <span className="font-sans text-[15.5px] font-semibold text-charcoal">
                      {d.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal step={1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
