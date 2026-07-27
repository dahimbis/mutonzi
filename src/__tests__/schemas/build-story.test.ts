import { describe, it, expect } from "vitest";
import { buildStorySchema, buildStageSchema } from "@/lib/schemas/build-story";

describe("buildStageSchema", () => {
  const validStage = {
    stageNumber: 1,
    title: "Site preparation",
    shortExplanation: "Workers clear the land and mark the boundaries.",
    technicalExplanation:
      "Topographical survey conducted, vegetation removed, soil tested for bearing capacity.",
    materials: ["survey stakes", "clearing equipment"],
    toolsOrMachines: ["bulldozer", "surveying equipment"],
    visualDescription:
      "An empty lot being cleared, with workers and a bulldozer. Survey markers visible.",
    certainty: "common-process" as const,
  };

  it("accepts valid stage data", () => {
    const result = buildStageSchema.safeParse(validStage);
    expect(result.success).toBe(true);
  });

  it("rejects invalid certainty values", () => {
    const result = buildStageSchema.safeParse({
      ...validStage,
      certainty: "maybe",
    });
    expect(result.success).toBe(false);
  });

  it("rejects stageNumber of 0", () => {
    const result = buildStageSchema.safeParse({
      ...validStage,
      stageNumber: 0,
    });
    expect(result.success).toBe(false);
  });
});

describe("buildStorySchema", () => {
  const makeStages = (count: number) =>
    Array.from({ length: count }, (_, i) => ({
      stageNumber: i + 1,
      title: `Stage ${i + 1}`,
      shortExplanation: `Short explanation ${i + 1}`,
      technicalExplanation: `Technical explanation ${i + 1}`,
      materials: ["material"],
      toolsOrMachines: ["tool"],
      visualDescription: `Visual desc ${i + 1}`,
      certainty: "common-process" as const,
    }));

  it("accepts valid story with 6 stages", () => {
    const result = buildStorySchema.safeParse({
      objectName: "Apartment building",
      category: "building",
      totalStages: 6,
      stages: makeStages(6),
    });
    expect(result.success).toBe(true);
  });

  it("accepts story with 4 stages (short)", () => {
    const result = buildStorySchema.safeParse({
      objectName: "Chair",
      category: "furniture",
      totalStages: 4,
      stages: makeStages(4),
    });
    expect(result.success).toBe(true);
  });

  it("accepts story with 8 stages (detailed)", () => {
    const result = buildStorySchema.safeParse({
      objectName: "Bridge",
      category: "infrastructure",
      totalStages: 8,
      stages: makeStages(8),
    });
    expect(result.success).toBe(true);
  });

  it("rejects fewer than 4 stages", () => {
    const result = buildStorySchema.safeParse({
      objectName: "test",
      category: "test",
      totalStages: 3,
      stages: makeStages(3),
    });
    expect(result.success).toBe(false);
  });

  it("rejects non-sequential stage numbers", () => {
    const stages = makeStages(6);
    stages[2].stageNumber = 5; // out of order
    const result = buildStorySchema.safeParse({
      objectName: "test",
      category: "test",
      totalStages: 6,
      stages,
    });
    expect(result.success).toBe(false);
  });

  it("rejects more than 8 stages", () => {
    const result = buildStorySchema.safeParse({
      objectName: "test",
      category: "test",
      totalStages: 10,
      stages: makeStages(10),
    });
    expect(result.success).toBe(false);
  });
});
