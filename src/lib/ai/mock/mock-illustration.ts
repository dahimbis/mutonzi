import type { IllustrationProvider } from "../types";
import { generateSceneSVG } from "@/lib/svg/scene-generator";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Store the category for scene generation
let currentCategory = "building";

export function setMockCategory(category: string) {
  currentCategory = category;
}

export class MockIllustrationProvider implements IllustrationProvider {
  private category: string;

  constructor(category?: string) {
    this.category = category || currentCategory;
  }

  async generateScene(
    _prompt: string,
    stageNumber: number,
    totalStages: number
  ): Promise<string> {
    // Simulate generation time (shorter per scene)
    await delay(500);

    return generateSceneSVG(stageNumber, totalStages, this.category, "");
  }
}
