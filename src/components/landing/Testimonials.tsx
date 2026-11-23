import { Info, Quote } from "lucide-react";
import { SAMPLE_TESTIMONIALS } from "@/lib/landing-content";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-lavender py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Student stories" title="What a CareerPilot journey can look like" />
        <p className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-warning-soft px-4 py-1.5 text-xs font-semibold text-foreground">
          <Info className="size-3.5 text-warning" />
          Sample content — illustrative stories, not real users
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((t) => (
            <figure key={t.persona} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
              <Quote className="size-7 text-primary-glow" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-foreground">“{t.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-bold text-foreground">{t.persona}</p>
                <p className="text-xs text-muted-foreground">{t.place} · Sample</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
