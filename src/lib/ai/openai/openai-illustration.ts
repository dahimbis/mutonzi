import OpenAI from "openai";
import type { IllustrationProvider } from "../types";
import { getIllustrationPrompt } from "@/lib/prompts/illustration-prompt";

export class OpenAIIllustrationProvider implements IllustrationProvider {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateScene(
    prompt: string,
    stageNumber: number,
    totalStages: number
  ): Promise<string> {
    const fullPrompt = getIllustrationPrompt(prompt, stageNumber, totalStages);

    const response = await this.client.images.generate({
      model: "dall-e-3",
      prompt: fullPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      style: "vivid",
    });

    const imageUrl = response.data?.[0]?.url;
    if (!imageUrl) {
      throw new Error(`Failed to generate illustration for stage ${stageNumber}`);
    }

    return imageUrl;
  }
}
