import { z } from "zod";

export const explanationLevelSchema = z.enum(["simple", "student", "technical"]);

export const storyLengthSchema = z.enum(["short", "standard", "detailed"]);

export const storySettingsSchema = z.object({
  explanationLevel: explanationLevelSchema,
  storyLength: storyLengthSchema,
  narrationEnabled: z.boolean(),
});

export type StorySettingsSchema = z.infer<typeof storySettingsSchema>;
