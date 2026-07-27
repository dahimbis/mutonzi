"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { ImagePreview } from "@/components/upload/ImagePreview";
import {
  IdentificationCard,
  CustomNameInput,
} from "@/components/identification/IdentificationCard";
import { StorySettings } from "@/components/settings/StorySettings";
import { LoadingExperience } from "@/components/shared/LoadingExperience";
import type { ImageAnalysis } from "@/types/analysis";
import type { StorySettings as StorySettingsType } from "@/types/settings";
import type { SavedStory } from "@/types/story";
import { getStorageProvider } from "@/lib/storage/local-storage";

type Step = "upload" | "analyzing" | "identification" | "custom-name" | "settings" | "generating";

const ANALYSIS_MESSAGES = [
  "Analyzing the image...",
  "Identifying visible materials...",
  "Detecting structural features...",
];

const GENERATION_MESSAGES = [
  "Reconstructing the likely build process...",
  "Planning the story stages...",
  "Creating the cartoon scenes...",
  "Adding the finishing touches...",
  "Preparing narration...",
  "Finalizing the story...",
];

export default function CreatePage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [imageBase64, setImageBase64] = useState<string>("");
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = useCallback(async (selectedFile: File, previewUrl: string) => {
    setFile(selectedFile);
    setPreview(previewUrl);
    setError(null);

    // Convert to base64 for API
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageBase64(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
  }, []);

  const handleRemoveImage = useCallback(() => {
    setFile(null);
    setPreview("");
    setImageBase64("");
    setAnalysis(null);
    setStep("upload");
  }, []);

  const handleContinueToAnalysis = useCallback(async () => {
    if (!imageBase64) return;
    setStep("analyzing");
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageBase64 }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Analysis failed");
      }

      const data = await response.json();
      setAnalysis(data);
      setStep("identification");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze image");
      setStep("upload");
    }
  }, [imageBase64]);

  const handleConfirmIdentification = useCallback((confirmedAnalysis: ImageAnalysis) => {
    setAnalysis(confirmedAnalysis);
    setStep("settings");
  }, []);

  const handleCustomName = useCallback(
    (name: string) => {
      if (analysis) {
        setAnalysis({ ...analysis, objectName: name });
        setStep("settings");
      }
    },
    [analysis]
  );

  const handleGenerate = useCallback(
    async (settings: StorySettingsType) => {
      if (!analysis) return;
      setStep("generating");
      setError(null);

      try {
        // Generate story
        const storyResponse = await fetch("/api/generate-story", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ analysis, settings }),
        });

        if (!storyResponse.ok) {
          const data = await storyResponse.json();
          throw new Error(data.error || "Story generation failed");
        }

        const story = await storyResponse.json();

        // Generate scenes
        const scenes = story.stages.map(
          (stage: { visualDescription: string; stageNumber: number }) => ({
            prompt: stage.visualDescription,
            stageNumber: stage.stageNumber,
            totalStages: story.totalStages,
            category: analysis.category,
          })
        );

        const scenesResponse = await fetch("/api/generate-scenes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ scenes }),
        });

        if (!scenesResponse.ok) {
          const data = await scenesResponse.json();
          throw new Error(data.error || "Scene generation failed");
        }

        const { illustrations } = await scenesResponse.json();

        // Save story
        const storyId = uuidv4();
        const savedStory: SavedStory = {
          id: storyId,
          objectName: analysis.objectName,
          category: analysis.category,
          dateCreated: new Date().toISOString(),
          originalImage: imageBase64,
          analysis,
          settings,
          story,
          illustrations,
        };

        const storage = getStorageProvider();
        storage.saveStory(savedStory);

        // Navigate to story player
        router.push(`/story/${storyId}`);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Generation failed");
        setStep("settings");
      }
    },
    [analysis, imageBase64, router]
  );

  return (
    <div className="flex-1 py-8 px-4 sm:px-6">
      {/* Progress steps */}
      <div className="max-w-2xl mx-auto mb-8">
        <ProgressSteps currentStep={step} />
      </div>

      {/* Error */}
      {error && step !== "analyzing" && step !== "generating" && (
        <div className="max-w-lg mx-auto mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 flex items-start gap-2" role="alert">
          <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          <div>
            <p>{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-1 text-red-800 font-medium underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Step content */}
      {step === "upload" && (
        <div>
          {!file ? (
            <ImageUploader onImageSelected={handleImageSelected} />
          ) : (
            <div className="space-y-6">
              <ImagePreview
                preview={preview}
                fileName={file.name}
                onRemove={handleRemoveImage}
              />
              <div className="text-center">
                <button
                  onClick={handleContinueToAnalysis}
                  className="px-8 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-all shadow-sm hover:shadow"
                >
                  Analyze Image
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {step === "analyzing" && (
        <LoadingExperience messages={ANALYSIS_MESSAGES} intervalMs={2000} />
      )}

      {step === "identification" && analysis && (
        <IdentificationCard
          analysis={analysis}
          imagePreview={preview}
          onConfirm={handleConfirmIdentification}
          onChangeIdentification={() => setStep("custom-name")}
        />
      )}

      {step === "custom-name" && analysis && (
        <CustomNameInput
          initialName={analysis.objectName}
          onSubmit={handleCustomName}
          onCancel={() => setStep("identification")}
        />
      )}

      {step === "settings" && analysis && (
        <StorySettings
          objectName={analysis.objectName}
          onGenerate={handleGenerate}
        />
      )}

      {step === "generating" && (
        <LoadingExperience messages={GENERATION_MESSAGES} intervalMs={2500} />
      )}
    </div>
  );
}

function ProgressSteps({ currentStep }: { currentStep: Step }) {
  const steps = [
    { key: "upload", label: "Upload" },
    { key: "identification", label: "Identify" },
    { key: "settings", label: "Settings" },
    { key: "generating", label: "Generate" },
  ];

  const getStepStatus = (stepKey: string) => {
    const order = ["upload", "analyzing", "identification", "custom-name", "settings", "generating"];
    const currentIdx = order.indexOf(currentStep);
    const stepIdx = order.indexOf(stepKey);

    // Map analyzing to upload group, custom-name to identification group
    const groupMap: Record<string, number> = {
      upload: 0,
      analyzing: 0,
      identification: 1,
      "custom-name": 1,
      settings: 2,
      generating: 3,
    };

    const displayStepGroup: Record<string, number> = {
      upload: 0,
      identification: 1,
      settings: 2,
      generating: 3,
    };

    const currentGroup = groupMap[currentStep] ?? 0;
    const thisGroup = displayStepGroup[stepKey] ?? 0;

    if (currentGroup > thisGroup) return "complete";
    if (currentGroup === thisGroup) return "current";
    return "upcoming";
  };

  return (
    <div className="flex items-center justify-between">
      {steps.map((s, idx) => {
        const status = getStepStatus(s.key);
        return (
          <div key={s.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  status === "complete"
                    ? "bg-primary text-white"
                    : status === "current"
                    ? "bg-primary text-white scale-110"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {status === "complete" ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  idx + 1
                )}
              </div>
              <span
                className={`text-xs mt-1 ${
                  status === "current" ? "font-semibold text-primary" : "text-muted"
                }`}
              >
                {s.label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 ${
                  status === "complete" ? "bg-primary" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
