import type { Roadmap, RoadmapStage } from "./roadmaps";

// Every tickable step in a roadmap: each topic, each video class and the stage project.
export const topicId = (stage: number, topic: number) => `s${stage}:topic:${topic}`;
export const videoId = (stage: number, id: string) => `s${stage}:video:${id}`;
export const projectId = (stage: number) => `s${stage}:project`;

export function stageItemIds(stage: RoadmapStage, index: number): string[] {
  return [
    ...stage.topics.map((_, j) => topicId(index, j)),
    ...stage.videos.map((v) => videoId(index, v.id)),
    projectId(index),
  ];
}

export function roadmapItemIds(roadmap: Roadmap): string[] {
  return roadmap.stages.flatMap((s, i) => stageItemIds(s, i));
}

function percent(ids: string[], done: ReadonlySet<string>): number {
  if (ids.length === 0) return 0;
  const completed = ids.filter((id) => done.has(id)).length;
  return Math.round((completed / ids.length) * 100);
}

export function stagePercent(stage: RoadmapStage, index: number, done: ReadonlySet<string>): number {
  return percent(stageItemIds(stage, index), done);
}

export function roadmapPercent(roadmap: Roadmap, done: ReadonlySet<string>): number {
  return percent(roadmapItemIds(roadmap), done);
}

export function countDone(roadmap: Roadmap, done: ReadonlySet<string>): { done: number; total: number } {
  const ids = roadmapItemIds(roadmap);
  return { done: ids.filter((id) => done.has(id)).length, total: ids.length };
}

/** First stage that still has unfinished steps; last stage when everything is done. */
export function nextStageIndex(roadmap: Roadmap, done: ReadonlySet<string>): number {
  const i = roadmap.stages.findIndex((s, idx) => stagePercent(s, idx, done) < 100);
  return i === -1 ? roadmap.stages.length - 1 : i;
}
