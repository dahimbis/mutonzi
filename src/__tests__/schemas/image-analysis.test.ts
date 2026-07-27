import { describe, it, expect } from "vitest";
import { imageAnalysisSchema } from "@/lib/schemas/image-analysis";

describe("imageAnalysisSchema", () => {
  const validAnalysis = {
    objectName: "Reinforced concrete apartment building",
    category: "building",
    description: "A modern 5-story reinforced concrete apartment building with balconies.",
    confidence: 0.85,
    visibleMaterials: ["concrete", "glass", "steel railing"],
    visibleFeatures: ["balconies", "flat roof", "rectangular windows"],
    possibleConstructionMethod: "Reinforced concrete frame with masonry infill walls",
    limitations: [
      "Interior structure not visible",
      "Foundation type cannot be determined from image",
    ],
  };

  it("accepts valid analysis data", () => {
    const result = imageAnalysisSchema.safeParse(validAnalysis);
    expect(result.success).toBe(true);
  });

  it("rejects missing objectName", () => {
    const result = imageAnalysisSchema.safeParse({
      ...validAnalysis,
      objectName: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects confidence below 0", () => {
    const result = imageAnalysisSchema.safeParse({
      ...validAnalysis,
      confidence: -0.1,
    });
    expect(result.success).toBe(false);
  });

  it("rejects confidence above 1", () => {
    const result = imageAnalysisSchema.safeParse({
      ...validAnalysis,
      confidence: 1.5,
    });
    expect(result.success).toBe(false);
  });

  it("accepts empty arrays for materials and features", () => {
    const result = imageAnalysisSchema.safeParse({
      ...validAnalysis,
      visibleMaterials: [],
      visibleFeatures: [],
      limitations: [],
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const result = imageAnalysisSchema.safeParse({
      objectName: "test",
    });
    expect(result.success).toBe(false);
  });
});
