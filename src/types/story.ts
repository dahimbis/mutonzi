import type { ImageAnalysis } from "./analysis";
import type { StorySettings } from "./settings";

export type CertaintyLevel = "common-process" | "likely" | "uncertain";

export interface BuildStage {
  stageNumber: number;
  title: string;
  shortExplanation: string;
  technicalExplanation: string;
  materials: string[];
  toolsOrMachines: string[];
  visualDescription: string;
  certainty: CertaintyLevel;
}

export interface BuildStory {
  objectName: string;
  category: string;
  totalStages: number;
  stages: BuildStage[];
}

export interface SavedStory {
  id: string;
  objectName: string;
  category: string;
  dateCreated: string;
  originalImage: string;
  analysis: ImageAnalysis;
  settings: StorySettings;
  story: BuildStory;
  illustrations: string[];
}
