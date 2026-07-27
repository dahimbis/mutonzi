import type { VisionProvider, StoryProvider, IllustrationProvider } from "./types";
import { MockVisionProvider } from "./mock/mock-vision";
import { MockStoryProvider } from "./mock/mock-story";
import { MockIllustrationProvider } from "./mock/mock-illustration";

function isMockMode(): boolean {
  return process.env.NEXT_PUBLIC_USE_MOCK_AI === "true";
}

export function getVisionProvider(): VisionProvider {
  if (isMockMode()) {
    return new MockVisionProvider();
  }
  // Real provider loaded dynamically to avoid bundling OpenAI SDK when not needed
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { OpenAIVisionProvider } = require("./openai/openai-vision");
  return new OpenAIVisionProvider();
}

export function getStoryProvider(): StoryProvider {
  if (isMockMode()) {
    return new MockStoryProvider();
  }
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { OpenAIStoryProvider } = require("./openai/openai-story");
  return new OpenAIStoryProvider();
}

export function getIllustrationProvider(category?: string): IllustrationProvider {
  if (isMockMode()) {
    return new MockIllustrationProvider(category);
  }
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { OpenAIIllustrationProvider } = require("./openai/openai-illustration");
  return new OpenAIIllustrationProvider();
}
