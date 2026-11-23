import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, ExternalLink, Hammer, ListChecks, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { RoadmapStage } from "@/lib/roadmaps";
import { projectId, stagePercent, topicId, videoId } from "@/lib/roadmap-progress";
import { cn } from "@/lib/utils";
import { VideoPlayer } from "./VideoPlayer";

type Props = {
  stage: RoadmapStage;
  index: number;
  total: number;
  done: ReadonlySet<string>;
  onToggle: (id: string) => void;
  onGo: (index: number) => void;
};

export function StagePanel({ stage, index, total, done, onToggle, onGo }: Props) {
  const [active, setActive] = useState(0);
  const video = stage.videos[active] ?? stage.videos[0];
  const pct = stagePercent(stage, index, done);
  const projectDone = done.has(projectId(index));

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
          Stage {index + 1} of {total} · {stage.duration}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{stage.title}</h2>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
            {pct}% complete
          </span>
        </div>
        <p className="mt-2 max-w-2xl text-muted-foreground">{stage.summary}</p>
      </header>

      {/* Video classes */}
      <section aria-labelledby={`videos-${index}`}>
        <h3 id={`videos-${index}`} className="flex items-center gap-2 text-lg font-bold text-foreground">
          <MonitorPlay className="size-5 text-info" /> Video classes
        </h3>
        {video && (
          <div className="mt-4">
            <VideoPlayer key={`${index}-${video.id}`} video={video} />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                variant={done.has(videoId(index, video.id)) ? "soft" : "hero"}
                size="sm"
                onClick={() => onToggle(videoId(index, video.id))}
              >
                {done.has(videoId(index, video.id)) ? <CheckCircle2 /> : <Circle />}
                {done.has(videoId(index, video.id)) ? "Watched" : "Mark as watched"}
              </Button>
              <Button asChild variant="ghost" size="sm">
                <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
                  Open on YouTube <ExternalLink />
                </a>
              </Button>
            </div>
          </div>
        )}
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {stage.videos.map((v, k) => {
            const watched = done.has(videoId(index, v.id));
            return (
              <li key={v.id}>
                <button
                  type="button"
                  onClick={() => setActive(k)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border bg-card p-2.5 text-left transition-all hover:shadow-soft",
                    k === active ? "border-primary/50 ring-2 ring-primary/15" : "border-border",
                  )}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-24 shrink-0 rounded-lg object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-sm font-semibold leading-snug text-foreground">{v.title}</span>
                    <span className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      {watched && <CheckCircle2 className="size-3.5 text-success" />}
                      {v.channel} · {v.length}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Topics */}
      <section aria-labelledby={`topics-${index}`} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h3 id={`topics-${index}`} className="flex items-center gap-2 text-lg font-bold text-foreground">
          <ListChecks className="size-5 text-primary" /> Topics to learn
        </h3>
        <ul className="mt-4 space-y-1">
          {stage.topics.map((t, j) => {
            const id = topicId(index, j);
            const checked = done.has(id);
            return (
              <li key={id}>
                <label
                  htmlFor={id}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-lavender"
                >
                  <Checkbox id={id} checked={checked} onCheckedChange={() => onToggle(id)} className="size-5 rounded-md" />
                  <span className={cn("text-sm", checked ? "text-muted-foreground line-through" : "text-foreground")}>
                    {t}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Project */}
      <section
        aria-labelledby={`project-${index}`}
        className={cn(
          "relative overflow-hidden rounded-2xl border p-6 shadow-soft",
          projectDone ? "border-success/40 bg-success-soft" : "border-primary/25 bg-lavender",
        )}
      >
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          <Hammer className="size-4" /> Build this project
        </p>
        <h3 id={`project-${index}`} className="mt-2 text-xl font-bold text-foreground">
          {stage.project.title}
        </h3>
        <p className="mt-2 text-muted-foreground">{stage.project.brief}</p>
        <p className="mt-4 text-sm font-semibold text-foreground">Your project is done when:</p>
        <ul className="mt-2 space-y-1.5">
          {stage.project.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2 text-sm text-foreground">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" /> {d}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button variant={projectDone ? "soft" : "hero"} onClick={() => onToggle(projectId(index))}>
            {projectDone ? <CheckCircle2 /> : <Hammer />}
            {projectDone ? "Project built" : "Mark project as built"}
          </Button>
          <p className="text-xs text-muted-foreground">Tip: put the code on GitHub and add the link to your resume.</p>
        </div>
      </section>

      <nav className="flex items-center justify-between gap-3 border-t border-border pt-6">
        <Button variant="outline" disabled={index === 0} onClick={() => onGo(index - 1)}>
          <ArrowLeft /> Previous stage
        </Button>
        <Button variant="hero" disabled={index === total - 1} onClick={() => onGo(index + 1)}>
          Next stage <ArrowRight />
        </Button>
      </nav>
    </div>
  );
}
