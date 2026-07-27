"use client";

import { motion } from "framer-motion";
import type { BuildStage } from "@/types/story";
import { CertaintyBadge } from "@/components/shared/CertaintyBadge";

interface StoryStageProps {
  stage: BuildStage;
  illustration: string;
  explanationLevel: string;
  direction: number;
}

export function StoryStage({
  stage,
  illustration,
  explanationLevel,
  direction,
}: StoryStageProps) {
  const explanation =
    explanationLevel === "technical"
      ? stage.technicalExplanation
      : stage.shortExplanation;

  return (
    <motion.div
      initial={{ x: direction * 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: direction * -300, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="w-full"
    >
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Illustration */}
        <div className="w-full lg:w-1/2">
          <div className="rounded-2xl overflow-hidden border border-border shadow-sm bg-gray-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={illustration}
              alt={stage.visualDescription}
              className="w-full aspect-[4/3] object-contain"
            />
          </div>
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-sm font-medium text-primary">
                Stage {stage.stageNumber}
              </span>
              <h3 className="text-xl font-bold text-foreground mt-0.5">
                {stage.title}
              </h3>
            </div>
            <CertaintyBadge certainty={stage.certainty} />
          </div>

          {/* Explanation (also serves as narration caption) */}
          <p className="text-muted leading-relaxed">{explanation}</p>

          {/* Materials */}
          {stage.materials.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1.5">
                Materials
              </p>
              <div className="flex flex-wrap gap-1.5">
                {stage.materials.map((mat) => (
                  <span
                    key={mat}
                    className="px-2 py-0.5 text-xs bg-blue-50 text-blue-700 rounded-md"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tools */}
          {stage.toolsOrMachines.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1.5">
                Tools & Machines
              </p>
              <div className="flex flex-wrap gap-1.5">
                {stage.toolsOrMachines.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 text-xs bg-amber-50 text-amber-700 rounded-md"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
