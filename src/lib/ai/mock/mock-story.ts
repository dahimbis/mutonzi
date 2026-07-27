import type { StoryProvider } from "../types";
import type { ImageAnalysis } from "@/types/analysis";
import type { StorySettings } from "@/types/settings";
import type { BuildStory } from "@/types/story";
import { STORY_LENGTH_STAGES } from "@/types/settings";
import { findMockData } from "./data";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function adaptExplanation(
  shortExplanation: string,
  technicalExplanation: string,
  level: string
): { short: string; technical: string } {
  if (level === "simple") {
    return {
      short: shortExplanation,
      technical: shortExplanation, // Use simple for both
    };
  }
  if (level === "technical") {
    return {
      short: technicalExplanation,
      technical: technicalExplanation,
    };
  }
  // student - use as-is
  return { short: shortExplanation, technical: technicalExplanation };
}

export class MockStoryProvider implements StoryProvider {
  async generateStory(analysis: ImageAnalysis, settings: StorySettings): Promise<BuildStory> {
    // Simulate API latency
    await delay(2000);

    const targetStages = STORY_LENGTH_STAGES[settings.storyLength];
    const mockData = findMockData(analysis.objectName);

    // Trim or select stages to match requested count
    let stages = mockData.stages.slice(0, targetStages);

    // Re-number and adapt explanation level
    stages = stages.map((stage, index) => {
      const adapted = adaptExplanation(
        stage.shortExplanation,
        stage.technicalExplanation,
        settings.explanationLevel
      );
      return {
        ...stage,
        stageNumber: index + 1,
        shortExplanation: adapted.short,
        technicalExplanation: adapted.technical,
      };
    });

    return {
      objectName: analysis.objectName,
      category: analysis.category,
      totalStages: stages.length,
      stages,
    };
  }
}
