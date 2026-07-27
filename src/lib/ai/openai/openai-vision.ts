import OpenAI from "openai";
import type { VisionProvider } from "../types";
import type { ImageAnalysis } from "@/types/analysis";
import { imageAnalysisSchema } from "@/lib/schemas/image-analysis";
import { getImageAnalysisPrompt } from "@/lib/prompts/image-analysis-prompt";

export class OpenAIVisionProvider implements VisionProvider {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async analyzeImage(imageBase64: string): Promise<ImageAnalysis> {
    const response = await this.client.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      max_tokens: 1000,
      messages: [
        {
          role: "system",
          content: getImageAnalysisPrompt(),
        },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: imageBase64,
                detail: "high",
              },
            },
            {
              type: "text",
              text: "Analyze this image and identify the building or object. Return structured JSON.",
            },
          ],
        },
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from vision model");
    }

    const parsed = JSON.parse(content);
    const validated = imageAnalysisSchema.parse(parsed);
    return validated;
  }
}
