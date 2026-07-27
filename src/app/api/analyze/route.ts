import { NextRequest, NextResponse } from "next/server";
import { getVisionProvider } from "@/lib/ai/provider-factory";
import { imageAnalysisSchema } from "@/lib/schemas/image-analysis";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image } = body;

    if (!image || typeof image !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid image data" },
        { status: 400 }
      );
    }

    const provider = getVisionProvider();
    const rawAnalysis = await provider.analyzeImage(image);

    // Validate with Zod
    const parsed = imageAnalysisSchema.safeParse(rawAnalysis);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Analysis produced invalid data", details: parsed.error.issues },
        { status: 500 }
      );
    }

    return NextResponse.json(parsed.data);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze image. Please try again." },
      { status: 500 }
    );
  }
}
