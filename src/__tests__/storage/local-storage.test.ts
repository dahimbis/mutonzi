import { describe, it, expect, beforeEach } from "vitest";
import { LocalStorageProvider } from "@/lib/storage/local-storage";
import type { SavedStory } from "@/types/story";

function makeSampleStory(id: string, name: string): SavedStory {
  return {
    id,
    objectName: name,
    category: "building",
    dateCreated: new Date().toISOString(),
    originalImage: "data:image/png;base64,fake",
    analysis: {
      objectName: name,
      category: "building",
      description: "Test",
      confidence: 0.9,
      visibleMaterials: ["concrete"],
      visibleFeatures: ["walls"],
      possibleConstructionMethod: "frame construction",
      limitations: [],
    },
    settings: {
      explanationLevel: "student",
      storyLength: "standard",
      narrationEnabled: true,
    },
    story: {
      objectName: name,
      category: "building",
      totalStages: 6,
      stages: Array.from({ length: 6 }, (_, i) => ({
        stageNumber: i + 1,
        title: `Stage ${i + 1}`,
        shortExplanation: "Short",
        technicalExplanation: "Technical",
        materials: ["material"],
        toolsOrMachines: ["tool"],
        visualDescription: "Visual",
        certainty: "common-process" as const,
      })),
    },
    illustrations: Array.from({ length: 6 }, () => "data:image/svg+xml;base64,fake"),
  };
}

describe("LocalStorageProvider", () => {
  let storage: LocalStorageProvider;

  beforeEach(() => {
    localStorage.clear();
    storage = new LocalStorageProvider();
  });

  it("saves and retrieves a story", () => {
    const story = makeSampleStory("test-1", "Test Building");
    storage.saveStory(story);
    const retrieved = storage.getStory("test-1");
    expect(retrieved).not.toBeNull();
    expect(retrieved!.objectName).toBe("Test Building");
  });

  it("lists stories in reverse chronological order", () => {
    const story1 = makeSampleStory("a", "First");
    story1.dateCreated = "2024-01-01T00:00:00Z";
    const story2 = makeSampleStory("b", "Second");
    story2.dateCreated = "2024-06-01T00:00:00Z";

    storage.saveStory(story1);
    storage.saveStory(story2);

    const list = storage.listStories();
    expect(list).toHaveLength(2);
    expect(list[0].objectName).toBe("Second");
    expect(list[1].objectName).toBe("First");
  });

  it("deletes a story", () => {
    const story = makeSampleStory("del-1", "To Delete");
    storage.saveStory(story);
    expect(storage.getStory("del-1")).not.toBeNull();

    storage.deleteStory("del-1");
    expect(storage.getStory("del-1")).toBeNull();
    expect(storage.listStories()).toHaveLength(0);
  });

  it("renames a story", () => {
    const story = makeSampleStory("ren-1", "Original Name");
    storage.saveStory(story);

    storage.renameStory("ren-1", "New Name");

    const list = storage.listStories();
    expect(list[0].objectName).toBe("New Name");

    const full = storage.getStory("ren-1");
    expect(full!.objectName).toBe("New Name");
  });

  it("returns null for non-existent story", () => {
    expect(storage.getStory("does-not-exist")).toBeNull();
  });

  it("returns empty list when no stories saved", () => {
    expect(storage.listStories()).toHaveLength(0);
  });
});
