import type { ImageAnalysis } from "@/types/analysis";
import type { StorySettings } from "@/types/settings";
import type { BuildStory } from "@/types/story";

export interface VisionProvider {
  analyzeImage(imageBase64: string): Promise<ImageAnalysis>;
}

export interface StoryProvider {
  generateStory(analysis: ImageAnalysis, settings: StorySettings): Promise<BuildStory>;
}

export interface IllustrationProvider {
  generateScene(prompt: string, stageNumber: number, totalStages: number): Promise<string>;
}
