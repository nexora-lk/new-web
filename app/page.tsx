import { Hero } from "@/components/sections/home/hero";
import { TechStrip } from "@/components/sections/home/tech-strip";
import { ServicesOverview } from "@/components/sections/home/services-overview";
import { Process } from "@/components/sections/home/process";
import { CaseStudies } from "@/components/sections/home/case-studies";
import { Testimonials } from "@/components/sections/home/testimonials";
import { Insights } from "@/components/sections/home/insights";
import { CtaBand } from "@/components/shared/cta-band";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TechStrip />
      <ServicesOverview />
      <Process />
      <CaseStudies />
      <Testimonials />
      <Insights />
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] px-6 pb-16 pt-2 sm:px-8 sm:pb-24">
          <CtaBand
            title="Let's build what's next."
            copy="Tell us where you're headed — we'll bring a plan, a team, and a Friday demo."
            cta="Start the conversation"
          />
        </div>
      </section>
    </main>
  );
}
