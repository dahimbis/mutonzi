"use client";

import { useState, useEffect } from "react";

interface LoadingExperienceProps {
  messages: string[];
  intervalMs?: number;
}

export function LoadingExperience({
  messages,
  intervalMs = 2500,
}: LoadingExperienceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, intervalMs);
    return () => clearInterval(interval);
  }, [messages.length, intervalMs]);

  const progress = ((currentIndex + 1) / messages.length) * 100;

  return (
    <div className="w-full max-w-md mx-auto text-center py-12">
      {/* Animated building blocks */}
      <div className="flex justify-center mb-8">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 animate-ping rounded-2xl bg-primary/20" />
          <div className="relative w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-primary animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Current message */}
      <p
        className="text-lg font-medium text-foreground mb-2 transition-opacity duration-300"
        aria-live="polite"
      >
        {messages[currentIndex]}
      </p>
      <p className="text-sm text-muted mb-6">This may take a moment...</p>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
