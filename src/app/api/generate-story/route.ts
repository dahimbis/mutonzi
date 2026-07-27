import { NextRequest, NextResponse } from "next/server";
import { getStoryProvider } from "@/lib/ai/provider-factory";
import { imageAnalysisSchema } from "@/lib/schemas/image-analysis";
import { storySettingsSchema } from "@/lib/schemas/story-settings";
import { buildStorySchema } from "@/lib/schemas/build-story";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { analysis, settings } = body;

    // Validate inputs
    const parsedAnalysis = imageAnalysisSchema.safeParse(analysis);
    if (!parsedAnalysis.success) {
      return NextResponse.json(
        { error: "Invalid analysis data", details: parsedAnalysis.error.issues },
        { status: 400 }
      );
    }

    const parsedSettings = storySettingsSchema.safeParse(settings);
    if (!parsedSettings.success) {
      return NextResponse.json(
        { error: "Invalid settings", details: parsedSettings.error.issues },
        { status: 400 }
      );
    }

    const provider = getStoryProvider();
    const rawStory = await provider.generateStory(parsedAnalysis.data, parsedSettings.data);

    // Validate output
    const parsedStory = buildStorySchema.safeParse(rawStory);
    if (!parsedStory.success) {
      return NextResponse.json(
        { error: "Story generation produced invalid data", details: parsedStory.error.issues },
        { status: 500 }
      );
    }

    return NextResponse.json(parsedStory.data);
  } catch (error) {
    console.error("Story generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate story. Please try again." },
      { status: 500 }
    );
  }
}
