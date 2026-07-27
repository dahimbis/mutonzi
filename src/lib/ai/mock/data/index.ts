import {
  apartmentBuildingAnalysis,
  apartmentBuildingStages,
} from "./apartment-building";
import { houseAnalysis, houseStages } from "./house";
import { bridgeAnalysis, bridgeStages } from "./bridge";
import { woodenChairAnalysis, woodenChairStages } from "./wooden-chair";
import { plasticBottleAnalysis, plasticBottleStages } from "./plastic-bottle";
import { smartphoneAnalysis, smartphoneStages } from "./smartphone";
import { runningShoeAnalysis, runningShoeStages } from "./running-shoe";
import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export interface MockDataEntry {
  analysis: ImageAnalysis;
  stages: BuildStage[];
  keywords: string[];
}

export const mockDataEntries: MockDataEntry[] = [
  {
    analysis: apartmentBuildingAnalysis,
    stages: apartmentBuildingStages,
    keywords: ["apartment", "building", "concrete", "multi-story", "flat", "block"],
  },
  {
    analysis: houseAnalysis,
    stages: houseStages,
    keywords: ["house", "home", "residential", "family", "suburban", "cottage"],
  },
  {
    analysis: bridgeAnalysis,
    stages: bridgeStages,
    keywords: ["bridge", "suspension", "span", "crossing", "river"],
  },
  {
    analysis: woodenChairAnalysis,
    stages: woodenChairStages,
    keywords: ["chair", "wooden", "furniture", "dining", "seat", "stool"],
  },
  {
    analysis: plasticBottleAnalysis,
    stages: plasticBottleStages,
    keywords: ["bottle", "plastic", "water", "pet", "container", "drink"],
  },
  {
    analysis: smartphoneAnalysis,
    stages: smartphoneStages,
    keywords: ["phone", "smartphone", "mobile", "iphone", "android", "device", "electronics"],
  },
  {
    analysis: runningShoeAnalysis,
    stages: runningShoeStages,
    keywords: ["shoe", "running", "sneaker", "trainer", "footwear", "athletic", "nike", "adidas"],
  },
];

export function findMockData(query: string): MockDataEntry {
  const lower = query.toLowerCase();
  const match = mockDataEntries.find((entry) =>
    entry.keywords.some((keyword) => lower.includes(keyword))
  );
  // Default to apartment building
  return match || mockDataEntries[0];
}
