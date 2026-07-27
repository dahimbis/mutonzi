"use client";

import { useState } from "react";
import type { ImageAnalysis } from "@/types/analysis";
import { ConfidenceIndicator } from "./ConfidenceIndicator";

interface IdentificationCardProps {
  analysis: ImageAnalysis;
  imagePreview: string;
  onConfirm: (analysis: ImageAnalysis) => void;
  onChangeIdentification: () => void;
}

export function IdentificationCard({
  analysis,
  imagePreview,
  onConfirm,
  onChangeIdentification,
}: IdentificationCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-surface rounded-3xl border border-border shadow-sm overflow-hidden">
        {/* Image + Analysis */}
        <div className="flex flex-col sm:flex-row">
          {/* Image thumbnail */}
          <div className="sm:w-1/3 bg-gray-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="Uploaded image"
              className="w-full h-48 sm:h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex-1 p-6">
            <h3 className="text-xl font-bold text-foreground mb-1">
              {analysis.objectName}
            </h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary mb-3">
              {analysis.category}
            </span>

            <p className="text-muted text-sm leading-relaxed mb-4">
              {analysis.description}
            </p>

            <ConfidenceIndicator confidence={analysis.confidence} />

            {/* Materials */}
            {analysis.visibleMaterials.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-medium text-muted uppercase tracking-wide mb-2">
                  Visible materials
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.visibleMaterials.map((mat) => (
                    <span
                      key={mat}
                      className="px-2 py-0.5 text-xs rounded-md bg-gray-100 text-gray-700"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Confirmation */}
        <div className="border-t border-border px-6 py-5">
          <p className="text-center font-medium mb-4">Does this look correct?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => onConfirm(analysis)}
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-all shadow-sm hover:shadow"
            >
              Yes, continue
            </button>
            <button
              onClick={onChangeIdentification}
              className="px-6 py-3 bg-surface text-foreground rounded-xl font-medium border border-border hover:border-primary/30 hover:bg-surface-hover transition-all"
            >
              Change identification
            </button>
          </div>
        </div>
      </div>

      {/* Limitations notice */}
      {analysis.limitations.length > 0 && (
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-xs font-medium text-amber-800 mb-1">Limitations</p>
          <ul className="text-xs text-amber-700 space-y-0.5">
            {analysis.limitations.map((lim, i) => (
              <li key={i}>• {lim}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

interface CustomNameInputProps {
  initialName: string;
  onSubmit: (name: string) => void;
  onCancel: () => void;
}

export function CustomNameInput({ initialName, onSubmit, onCancel }: CustomNameInputProps) {
  const [name, setName] = useState(initialName);

  const suggestions = [
    "Reinforced concrete apartment building",
    "Steel suspension bridge",
    "Wooden dining chair",
    "Plastic water bottle",
    "Running shoe",
    "Smartphone",
    "Single-family house",
  ];

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-surface rounded-3xl border border-border shadow-sm p-6">
        <h3 className="text-lg font-bold mb-2">What is this object?</h3>
        <p className="text-sm text-muted mb-4">
          Enter a name or pick from common examples below
        </p>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Wooden dining chair"
          className="w-full px-4 py-3 border border-border rounded-xl focus:border-primary focus:ring-1 focus:ring-primary text-foreground bg-background transition-colors"
          autoFocus
        />

        {/* Suggestions */}
        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setName(s)}
              className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => name.trim() && onSubmit(name.trim())}
            disabled={!name.trim()}
            className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Use this name
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-3 text-muted hover:text-foreground rounded-xl font-medium border border-border hover:border-primary/30 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
