import { z } from "zod";

export const certaintyLevelSchema = z.enum(["common-process", "likely", "uncertain"]);

export const buildStageSchema = z.object({
  stageNumber: z.number().int().positive(),
  title: z.string().min(1, "Stage title is required"),
  shortExplanation: z.string().min(1),
  technicalExplanation: z.string().min(1),
  materials: z.array(z.string()),
  toolsOrMachines: z.array(z.string()),
  visualDescription: z.string().min(1),
  certainty: certaintyLevelSchema,
});

export const buildStorySchema = z.object({
  objectName: z.string().min(1),
  category: z.string().min(1),
  totalStages: z.number().int().min(4).max(8),
  stages: z
    .array(buildStageSchema)
    .min(4)
    .max(8)
    .refine(
      (stages) => {
        for (let i = 0; i < stages.length; i++) {
          if (stages[i].stageNumber !== i + 1) return false;
        }
        return true;
      },
      { message: "Stage numbers must be sequential starting from 1" }
    ),
});

export type BuildStageSchema = z.infer<typeof buildStageSchema>;
export type BuildStorySchema = z.infer<typeof buildStorySchema>;
