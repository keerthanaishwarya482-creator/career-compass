import { Clock, Layers } from "lucide-react";
import { CAREER_PATHS } from "@/lib/landing-content";
import { SectionHeading } from "./SectionHeading";

export function CareerPaths() {
  return (
    <section id="careers" className="scroll-mt-20 bg-gradient-lavender py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Popular career paths"
            title="Roadmaps for the roles India is hiring for"
            body="Each path breaks into stages, topics, projects and resources you can tick off one by one."
          />
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Durations are typical self-study estimates at 10–15 hours a week, not guarantees.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAREER_PATHS.map((c) => (
            <article
              key={c.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card"
            >
              <h3 className="text-lg font-bold text-foreground">{c.title}</h3>
              <ul className="mt-4 mb-6 flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <li key={s} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center gap-4 border-t border-border pt-4 text-xs font-medium text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 text-info" /> {c.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="size-3.5 text-primary" /> {c.stages} stages
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
