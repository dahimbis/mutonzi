"use client";

import { useState } from "react";
import type { StorySettings as StorySettingsType } from "@/types/settings";
import { DEFAULT_SETTINGS } from "@/types/settings";

interface StorySettingsProps {
  onGenerate: (settings: StorySettingsType) => void;
  objectName: string;
}

export function StorySettings({ onGenerate, objectName }: StorySettingsProps) {
  const [settings, setSettings] = useState<StorySettingsType>(DEFAULT_SETTINGS);

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-surface rounded-3xl border border-border shadow-sm p-6 sm:p-8">
        <h3 className="text-xl font-bold text-center mb-2">Story Settings</h3>
        <p className="text-sm text-muted text-center mb-8">
          Customize the story for &ldquo;{objectName}&rdquo;
        </p>

        {/* Explanation Level */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-foreground block mb-3">
            Explanation Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "simple", label: "Simple", desc: "Easy to follow" },
              { value: "student", label: "Student", desc: "Balanced detail" },
              { value: "technical", label: "Technical", desc: "Full detail" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() =>
                  setSettings({ ...settings, explanationLevel: opt.value as StorySettingsType["explanationLevel"] })
                }
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  settings.explanationLevel === opt.value
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <p className="text-sm font-semibold">{opt.label}</p>
                <p className="text-xs text-muted mt-0.5">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Story Length */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-foreground block mb-3">
            Story Length
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "short", label: "Short", desc: "4 stages" },
              { value: "standard", label: "Standard", desc: "6 stages" },
              { value: "detailed", label: "Detailed", desc: "8 stages" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() =>
                  setSettings({ ...settings, storyLength: opt.value as StorySettingsType["storyLength"] })
                }
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  settings.storyLength === opt.value
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <p className="text-sm font-semibold">{opt.label}</p>
                <p className="text-xs text-muted mt-0.5">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Narration */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-semibold text-foreground">
                Narration
              </label>
              <p className="text-xs text-muted mt-0.5">
                Read the story aloud using text-to-speech
              </p>
            </div>
            <button
              onClick={() =>
                setSettings({ ...settings, narrationEnabled: !settings.narrationEnabled })
              }
              className={`relative w-12 h-7 rounded-full transition-colors ${
                settings.narrationEnabled ? "bg-primary" : "bg-gray-300"
              }`}
              role="switch"
              aria-checked={settings.narrationEnabled}
              aria-label="Toggle narration"
            >
              <span
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-sm transition-transform ${
                  settings.narrationEnabled ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Visual Style (info only) */}
        <div className="mb-8 p-3 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎨</span>
            <div>
              <p className="text-sm font-medium">Clean educational cartoon</p>
              <p className="text-xs text-muted">
                Simple shapes, friendly colors, clear progress
              </p>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={() => onGenerate(settings)}
          className="w-full py-4 bg-primary text-white rounded-2xl text-lg font-semibold hover:bg-primary-dark transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          Generate Story
        </button>
      </div>
    </div>
  );
}
