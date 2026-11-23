import { useEffect, useRef, useState, type ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Clock, Hammer, Layers, MonitorPlay, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/Logo";
import { StagePanel } from "@/components/learning/StagePanel";
import { useRoadmapProgress } from "@/hooks/use-roadmap-progress";
import { countVideos, getRoadmap } from "@/lib/roadmaps";
import { countDone, nextStageIndex, roadmapPercent, stagePercent } from "@/lib/roadmap-progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/careers/$slug")({
  loader: ({ params }) => {
    const roadmap = getRoadmap(params.slug);
    if (!roadmap) throw notFound();
    return { roadmap };
  },
  head: ({ loaderData }) => {
    const r = loaderData?.roadmap;
    const title = r ? `${r.title} Roadmap — Video Classes & Projects | CareerPilot` : "Career roadmap | CareerPilot";
    const description = r
      ? `Learn to become a ${r.title} with free video classes, topic checklists and a hands-on project for every stage.`
      : "Career roadmap with video classes and projects.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-5 text-center">
      <h1 className="text-3xl font-bold text-foreground">Career path not found</h1>
      <p className="text-muted-foreground">This roadmap doesn't exist. Pick one of our career paths instead.</p>
      <Button asChild variant="hero">
        <Link to="/" hash="careers">See all career paths</Link>
      </Button>
    </div>
  ),
  component: CareerRoadmapPage,
});

function CareerRoadmapPage() {
  const { roadmap } = Route.useLoaderData();
  const { done, ready, toggle, reset } = useRoadmapProgress(roadmap.slug);
  const [current, setCurrent] = useState(0);
  const initialised = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Open the first unfinished stage once saved progress has loaded.
  useEffect(() => {
    if (ready && !initialised.current) {
      initialised.current = true;
      setCurrent(nextStageIndex(roadmap, done));
    }
  }, [ready, roadmap, done]);

  const goTo = (i: number) => {
    setCurrent(i);
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pct = roadmapPercent(roadmap, done);
  const counts = countDone(roadmap, done);
  const stage = roadmap.stages[current];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />
          <Button asChild variant="ghost" size="sm">
            <Link to="/" hash="careers">
              <ArrowLeft /> All career paths
            </Link>
          </Button>
        </div>
      </header>

      <section className="bg-gradient-lavender">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1fr_340px] lg:px-8 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Career roadmap</p>
            <h1 className="mt-3 text-4xl font-extrabold text-foreground sm:text-5xl">{roadmap.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{roadmap.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {roadmap.skills.map((s) => (
                <li key={s} className="rounded-lg bg-card px-3 py-1.5 text-xs font-semibold text-secondary-foreground shadow-soft">
                  {s}
                </li>
              ))}
            </ul>
            <dl className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm">
              <Stat icon={<Clock className="size-4 text-info" />} label={roadmap.duration} />
              <Stat icon={<Layers className="size-4 text-primary" />} label={`${roadmap.stages.length} stages`} />
              <Stat icon={<MonitorPlay className="size-4 text-info" />} label={`${countVideos(roadmap)} video classes`} />
              <Stat icon={<Hammer className="size-4 text-primary" />} label={`${roadmap.stages.length} hands-on projects`} />
            </dl>
          </div>

          <aside className="self-start rounded-3xl border border-border bg-card p-6 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your progress</p>
            <p className="mt-2 font-display text-5xl font-extrabold text-primary">{ready ? pct : 0}%</p>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-gradient-primary transition-all duration-500" style={{ width: `${ready ? pct : 0}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {counts.done} of {counts.total} steps done — topics, classes and projects
            </p>
            <Button variant="hero" className="mt-5 w-full" onClick={() => goTo(nextStageIndex(roadmap, done))}>
              {counts.done === 0 ? "Start stage 1" : pct === 100 ? "Review roadmap" : `Continue stage ${nextStageIndex(roadmap, done) + 1}`}
            </Button>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Saved on this device for now. It will move to your account once sign-in is added.
            </p>
            {counts.done > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Clear all progress for this roadmap?")) reset();
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-destructive"
              >
                <RotateCcw className="size-3.5" /> Reset progress
              </button>
            )}
          </aside>
        </div>
      </section>

      <div ref={panelRef} className="mx-auto grid max-w-7xl scroll-mt-20 gap-8 px-5 py-10 lg:grid-cols-[290px_1fr] lg:px-8 lg:py-14">
        <nav aria-label="Roadmap stages" className="lg:sticky lg:top-24 lg:self-start">
          <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {roadmap.stages.map((s, i) => {
              const sp = stagePercent(s, i, done);
              const complete = sp === 100;
              return (
                <li key={s.title} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === current ? "step" : undefined}
                    className={cn(
                      "flex w-56 items-center gap-3 rounded-xl border p-3 text-left transition-all lg:w-full",
                      i === current ? "border-primary/40 bg-card shadow-soft" : "border-transparent hover:bg-lavender",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold",
                        complete
                          ? "bg-success text-primary-foreground"
                          : i === current
                            ? "bg-gradient-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground",
                      )}
                    >
                      {complete ? <CheckCircle2 className="size-5" /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground">{s.title}</span>
                      <span className="mt-1 block h-1 overflow-hidden rounded-full bg-secondary">
                        <span className="block h-full rounded-full bg-primary transition-all" style={{ width: `${sp}%` }} />
                      </span>
                      <span className="mt-1 block text-[11px] text-muted-foreground">{s.duration}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <main>
          {stage && (
            <StagePanel
              key={current}
              stage={stage}
              index={current}
              total={roadmap.stages.length}
              done={done}
              onToggle={toggle}
              onGo={goTo}
            />
          )}
          <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
            Video classes are free lessons published on YouTube by independent educators such as freeCodeCamp.org.
            CareerPilot isn't affiliated with them. Durations are typical self-study estimates at 10–15 hours a week, not
            guarantees.
          </p>
        </main>
      </div>
    </div>
  );
}

function Stat({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 font-semibold text-foreground">
      {icon}
      <span>{label}</span>
    </div>
  );
}
