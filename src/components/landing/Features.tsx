import { FEATURES } from "@/lib/landing-content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-lavender py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Platform features"
          title="Everything between “What should I do?” and “I got the offer”"
          body="Eight connected tools that share one profile, so every recommendation gets sharper as you grow."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <article
              key={f.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span
                className={cn(
                  "grid size-11 place-items-center rounded-xl transition-colors",
                  f.tone === "primary"
                    ? "bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    : "bg-info-soft text-info group-hover:bg-info group-hover:text-info-foreground",
                )}
              >
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
