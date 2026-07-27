import { NextRequest, NextResponse } from "next/server";
import { getIllustrationProvider } from "@/lib/ai/provider-factory";

interface SceneRequest {
  prompt: string;
  stageNumber: number;
  totalStages: number;
  category: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { scenes } = body as { scenes: SceneRequest[] };

    if (!scenes || !Array.isArray(scenes) || scenes.length === 0) {
      return NextResponse.json(
        { error: "Missing or invalid scenes data" },
        { status: 400 }
      );
    }

    const category = scenes[0]?.category || "building";
    const provider = getIllustrationProvider(category);

    // Generate all scenes (with fallback for failures)
    const illustrations = await Promise.all(
      scenes.map(async (scene) => {
        try {
          return await provider.generateScene(
            scene.prompt,
            scene.stageNumber,
            scene.totalStages
          );
        } catch (error) {
          console.error(`Scene ${scene.stageNumber} generation failed:`, error);
          // Return a placeholder on failure
          return createPlaceholderSVG(scene.stageNumber, scene.prompt);
        }
      })
    );

    return NextResponse.json({ illustrations });
  } catch (error) {
    console.error("Scene generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate scenes. Please try again." },
      { status: 500 }
    );
  }
}

function createPlaceholderSVG(stageNumber: number, description: string): string {
  const truncatedDesc =
    description.length > 80 ? description.substring(0, 80) + "..." : description;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
    <rect width="400" height="300" fill="#f1f5f9"/>
    <rect x="20" y="20" width="360" height="260" fill="#e2e8f0" rx="16"/>
    <circle cx="200" cy="120" r="40" fill="#cbd5e1"/>
    <text x="200" y="126" text-anchor="middle" fill="#64748b" font-size="24" font-family="system-ui">Stage ${stageNumber}</text>
    <text x="200" y="200" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="system-ui">${truncatedDesc}</text>
    <text x="200" y="250" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui">(Illustration unavailable)</text>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
