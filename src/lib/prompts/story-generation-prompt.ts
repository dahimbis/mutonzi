import type { ImageAnalysis } from "@/types/analysis";
import type { StorySettings } from "@/types/settings";

export function getStoryGenerationPrompt(
  analysis: ImageAnalysis,
  settings: StorySettings,
  stageCount: number
): string {
  const levelGuidance =
    settings.explanationLevel === "simple"
      ? "Use very simple language suitable for children aged 8-12. Short sentences, everyday words."
      : settings.explanationLevel === "technical"
      ? "Use precise technical terminology and include engineering/manufacturing details suitable for professionals or advanced students."
      : "Use clear, educational language suitable for high school or college students. Balance accessibility with accuracy.";

  return `You are an expert in construction and manufacturing processes. Generate a structured JSON story showing how a "${analysis.objectName}" is built/manufactured.

Return a JSON object with this exact structure:
{
  "objectName": "${analysis.objectName}",
  "category": "${analysis.category}",
  "totalStages": ${stageCount},
  "stages": [
    {
      "stageNumber": 1,
      "title": "Short stage title",
      "shortExplanation": "2-3 sentence explanation for general audiences",
      "technicalExplanation": "2-3 sentence technical explanation with industry terms",
      "materials": ["material1", "material2"],
      "toolsOrMachines": ["tool1", "tool2"],
      "visualDescription": "Detailed description for generating a cartoon illustration of this stage. Include: what's visible, colors, composition, and progress level.",
      "certainty": "common-process" | "likely" | "uncertain"
    }
  ]
}

Requirements:
- Generate exactly ${stageCount} stages
- Stage numbers must be sequential (1, 2, 3, ...)
- Begin with raw materials or site preparation
- Follow a realistic chronological order
- Show clear progress from start to finished product
- The final stage should show the completed object
- ${levelGuidance}
- Mark certainty as "common-process" for well-known steps, "likely" for reasonable assumptions, "uncertain" for speculative steps
- Visual descriptions should be detailed enough to generate consistent cartoon illustrations
- Do not claim to know specific details that cannot be determined from the image
- The object's known materials: ${analysis.visibleMaterials.join(", ")}
- Known construction method: ${analysis.possibleConstructionMethod}`;
}
