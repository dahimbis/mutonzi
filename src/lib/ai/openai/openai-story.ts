import OpenAI from "openai";
import type { StoryProvider } from "../types";
import type { ImageAnalysis } from "@/types/analysis";
import type { StorySettings } from "@/types/settings";
import type { BuildStory } from "@/types/story";
import { buildStorySchema } from "@/lib/schemas/build-story";
import { getStoryGenerationPrompt } from "@/lib/prompts/story-generation-prompt";
import { STORY_LENGTH_STAGES } from "@/types/settings";

export class OpenAIStoryProvider implements StoryProvider {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateStory(
    analysis: ImageAnalysis,
    settings: StorySettings
  ): Promise<BuildStory> {
    const stageCount = STORY_LENGTH_STAGES[settings.storyLength];
    const prompt = getStoryGenerationPrompt(analysis, settings, stageCount);

    const response = await this.client.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      max_tokens: 4000,
      messages: [
        {
          role: "system",
          content: prompt,
        },
        {
          role: "user",
          content: `Generate a ${stageCount}-stage construction/manufacturing story for: ${analysis.objectName}. Category: ${analysis.category}. Construction method: ${analysis.possibleConstructionMethod}. Visible materials: ${analysis.visibleMaterials.join(", ")}.`,
        },
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from story generation model");
    }

    const parsed = JSON.parse(content);
    const validated = buildStorySchema.parse(parsed);
    return validated;
  }
}
