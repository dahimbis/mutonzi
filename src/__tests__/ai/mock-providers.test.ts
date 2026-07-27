import { describe, it, expect } from "vitest";
import { MockVisionProvider } from "@/lib/ai/mock/mock-vision";
import { MockStoryProvider } from "@/lib/ai/mock/mock-story";
import { MockIllustrationProvider } from "@/lib/ai/mock/mock-illustration";
import { imageAnalysisSchema } from "@/lib/schemas/image-analysis";
import { buildStorySchema } from "@/lib/schemas/build-story";

describe("MockVisionProvider", () => {
  const provider = new MockVisionProvider();

  it("returns valid ImageAnalysis schema", async () => {
    const result = await provider.analyzeImage("data:image/png;base64,test");
    const parsed = imageAnalysisSchema.safeParse(result);
    expect(parsed.success).toBe(true);
  });

  it("returns a result with all required fields", async () => {
    const result = await provider.analyzeImage("data:image/png;base64,test");
    expect(result.objectName).toBeTruthy();
    expect(result.category).toBeTruthy();
    expect(result.description).toBeTruthy();
    expect(result.confidence).toBeGreaterThan(0);
    expect(result.confidence).toBeLessThanOrEqual(1);
    expect(Array.isArray(result.visibleMaterials)).toBe(true);
    expect(Array.isArray(result.visibleFeatures)).toBe(true);
  });
});

describe("MockStoryProvider", () => {
  const provider = new MockStoryProvider();
  const sampleAnalysis = {
    objectName: "Reinforced concrete apartment building",
    category: "building",
    description: "A multi-story building",
    confidence: 0.88,
    visibleMaterials: ["concrete"],
    visibleFeatures: ["balconies"],
    possibleConstructionMethod: "Reinforced concrete frame",
    limitations: [],
  };

  it("returns valid BuildStory for short length (4 stages)", async () => {
    const result = await provider.generateStory(sampleAnalysis, {
      explanationLevel: "student",
      storyLength: "short",
      narrationEnabled: true,
    });
    expect(result.totalStages).toBe(4);
    expect(result.stages).toHaveLength(4);
    const parsed = buildStorySchema.safeParse(result);
    expect(parsed.success).toBe(true);
  });

  it("returns valid BuildStory for standard length (6 stages)", async () => {
    const result = await provider.generateStory(sampleAnalysis, {
      explanationLevel: "student",
      storyLength: "standard",
      narrationEnabled: true,
    });
    expect(result.totalStages).toBe(6);
    expect(result.stages).toHaveLength(6);
    const parsed = buildStorySchema.safeParse(result);
    expect(parsed.success).toBe(true);
  });

  it("returns valid BuildStory for detailed length (8 stages)", async () => {
    const result = await provider.generateStory(sampleAnalysis, {
      explanationLevel: "technical",
      storyLength: "detailed",
      narrationEnabled: false,
    });
    expect(result.totalStages).toBe(8);
    expect(result.stages).toHaveLength(8);
    const parsed = buildStorySchema.safeParse(result);
    expect(parsed.success).toBe(true);
  });

  it("stages have sequential numbers", async () => {
    const result = await provider.generateStory(sampleAnalysis, {
      explanationLevel: "student",
      storyLength: "standard",
      narrationEnabled: true,
    });
    result.stages.forEach((stage, idx) => {
      expect(stage.stageNumber).toBe(idx + 1);
    });
  });
});

describe("MockIllustrationProvider", () => {
  const provider = new MockIllustrationProvider("building");

  it("returns a valid data URL", async () => {
    const result = await provider.generateScene("test prompt", 1, 6);
    expect(result).toMatch(/^data:image\/svg\+xml;base64,/);
  });

  it("generates different images for different stages", async () => {
    const scene1 = await provider.generateScene("prompt", 1, 6);
    const scene6 = await provider.generateScene("prompt", 6, 6);
    expect(scene1).not.toBe(scene6);
  });
});
