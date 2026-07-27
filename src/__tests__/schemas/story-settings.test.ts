import { describe, it, expect } from "vitest";
import { storySettingsSchema } from "@/lib/schemas/story-settings";

describe("storySettingsSchema", () => {
  it("accepts valid settings", () => {
    const result = storySettingsSchema.safeParse({
      explanationLevel: "student",
      storyLength: "standard",
      narrationEnabled: true,
    });
    expect(result.success).toBe(true);
  });

  it("accepts all explanation levels", () => {
    for (const level of ["simple", "student", "technical"]) {
      const result = storySettingsSchema.safeParse({
        explanationLevel: level,
        storyLength: "standard",
        narrationEnabled: true,
      });
      expect(result.success).toBe(true);
    }
  });

  it("accepts all story lengths", () => {
    for (const length of ["short", "standard", "detailed"]) {
      const result = storySettingsSchema.safeParse({
        explanationLevel: "student",
        storyLength: length,
        narrationEnabled: false,
      });
      expect(result.success).toBe(true);
    }
  });

  it("rejects invalid explanation level", () => {
    const result = storySettingsSchema.safeParse({
      explanationLevel: "expert",
      storyLength: "standard",
      narrationEnabled: true,
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing narrationEnabled", () => {
    const result = storySettingsSchema.safeParse({
      explanationLevel: "student",
      storyLength: "standard",
    });
    expect(result.success).toBe(false);
  });
});
