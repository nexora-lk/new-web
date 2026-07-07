import { Badge } from "@/components/ui/badge";
import { techChips } from "@/lib/data";

export function TechStrip() {
  return (
    <section className="border-t border-[#eef4f8] bg-white">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-[26px] px-6 py-8 sm:px-8">
        <span className="flex-none font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] text-faint">
          Built on platforms you trust
        </span>
        <div className="flex flex-wrap justify-center gap-[9px]">
          {techChips.map((chip) => (
            <Badge key={chip} variant="pill">
              {chip}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
