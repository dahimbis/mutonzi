export type ExplanationLevel = "simple" | "student" | "technical";

export type StoryLength = "short" | "standard" | "detailed";

export const STORY_LENGTH_STAGES: Record<StoryLength, number> = {
  short: 4,
  standard: 6,
  detailed: 8,
};

export interface StorySettings {
  explanationLevel: ExplanationLevel;
  storyLength: StoryLength;
  narrationEnabled: boolean;
}

export const DEFAULT_SETTINGS: StorySettings = {
  explanationLevel: "student",
  storyLength: "standard",
  narrationEnabled: true,
};
