import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Hammer, Layers, MonitorPlay } from "lucide-react";
import { ROADMAPS, countVideos } from "@/lib/roadmaps";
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
            body="Every stage comes with free video classes, a topic checklist and a hands-on project. Pick a path to start learning."
          />
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Durations are typical self-study estimates at 10–15 hours a week, not guarantees.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAPS.map((c) => (
            <Link
              key={c.slug}
              to="/careers/$slug"
              params={{ slug: c.slug }}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card"
            >
              <h3 className="text-lg font-bold text-foreground">{c.title}</h3>
              <ul className="mt-4 mb-5 flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <li key={s} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-auto grid grid-cols-2 gap-y-2 border-t border-border pt-4 text-xs font-medium text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 text-info" /> {c.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="size-3.5 text-primary" /> {c.stages.length} stages
                </span>
                <span className="flex items-center gap-1.5">
                  <MonitorPlay className="size-3.5 text-info" /> {countVideos(c)} video classes
                </span>
                <span className="flex items-center gap-1.5">
                  <Hammer className="size-3.5 text-primary" /> {c.stages.length} projects
                </span>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                Start learning <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
