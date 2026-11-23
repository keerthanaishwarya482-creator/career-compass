import { ArrowUpRight } from "lucide-react";
import { RESOURCES } from "@/lib/landing-content";
import { SectionHeading } from "./SectionHeading";

export function Resources() {
  return (
    <section id="resources" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Learning resources"
          title="Trusted, free places to learn"
          body="Roadmaps point you to reputable resources — many of them free and recognised in India."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r) => (
            <a
              key={r.name}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{r.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold text-info">{r.tag}</p>
                </div>
                <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
