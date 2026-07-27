import { z } from "zod";

export const imageAnalysisSchema = z.object({
  objectName: z.string().min(1, "Object name is required"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required"),
  confidence: z.number().min(0).max(1),
  visibleMaterials: z.array(z.string()),
  visibleFeatures: z.array(z.string()),
  possibleConstructionMethod: z.string().min(1),
  limitations: z.array(z.string()),
});

export type ImageAnalysisSchema = z.infer<typeof imageAnalysisSchema>;
