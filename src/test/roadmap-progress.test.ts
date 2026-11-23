import { describe, expect, it } from "vitest";
import { ROADMAPS, getRoadmap } from "@/lib/roadmaps";
import {
  nextStageIndex,
  projectId,
  roadmapPercent,
  stageItemIds,
  stagePercent,
  topicId,
} from "@/lib/roadmap-progress";

const mern = getRoadmap("mern-stack-developer")!;

describe("career roadmaps", () => {
  it("every career path has a video class and a project in every stage", () => {
    expect(ROADMAPS).toHaveLength(8);
    for (const r of ROADMAPS) {
      for (const s of r.stages) {
        expect(s.videos.length).toBeGreaterThanOrEqual(1);
        expect(s.project.title.length).toBeGreaterThan(0);
      }
    }
  });

  it("a stage is only 100% once its topics, video classes and project are all done", () => {
    const first = mern.stages[0]!;
    const all = new Set(stageItemIds(first, 0));
    expect(stagePercent(first, 0, all)).toBe(100);
    all.delete(projectId(0));
    expect(stagePercent(first, 0, all)).toBeLessThan(100);
  });

  it("opens the first unfinished stage", () => {
    const done = new Set(stageItemIds(mern.stages[0]!, 0));
    expect(nextStageIndex(mern, done)).toBe(1);
    expect(nextStageIndex(mern, new Set([topicId(0, 0)]))).toBe(0);
  });

  it("overall progress starts at 0%", () => {
    expect(roadmapPercent(mern, new Set())).toBe(0);
  });
});
