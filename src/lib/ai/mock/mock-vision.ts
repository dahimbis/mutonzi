import type { VisionProvider } from "../types";
import type { ImageAnalysis } from "@/types/analysis";
import { findMockData } from "./data";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockVisionProvider implements VisionProvider {
  async analyzeImage(imageBase64: string): Promise<ImageAnalysis> {
    // Simulate API latency
    await delay(1500);

    // Try to match based on any available filename hint in the base64 header
    // In practice, mock mode returns a default or matched category
    const hint = imageBase64.substring(0, 100).toLowerCase();

    let query = "apartment"; // default

    // Check for common patterns in the data URL or provide variety
    if (hint.includes("bridge")) query = "bridge";
    else if (hint.includes("chair") || hint.includes("furniture")) query = "chair";
    else if (hint.includes("bottle") || hint.includes("water")) query = "bottle";
    else if (hint.includes("phone") || hint.includes("smart")) query = "phone";
    else if (hint.includes("shoe") || hint.includes("running")) query = "shoe";
    else if (hint.includes("house") || hint.includes("home")) query = "house";

    // For truly random images, randomly pick a category for variety
    if (query === "apartment" && !hint.includes("building") && !hint.includes("apartment")) {
      const categories = ["apartment", "house", "chair", "bottle", "phone", "shoe", "bridge"];
      query = categories[Math.floor(Math.random() * categories.length)];
    }

    const mockData = findMockData(query);
    return mockData.analysis;
  }
}
