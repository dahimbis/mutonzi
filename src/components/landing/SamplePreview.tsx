"use client";

import { generateSceneSVG } from "@/lib/svg/scene-generator";

const sampleStages = [
  { number: 1, title: "Site preparation" },
  { number: 2, title: "Foundation" },
  { number: 3, title: "Concrete frame" },
  { number: 4, title: "Walls & floors" },
  { number: 5, title: "Exterior finishing" },
  { number: 6, title: "Complete!" },
];

export function SamplePreview() {
  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          See a sample story
        </h2>
        <p className="text-center text-muted mb-10">
          How an apartment building is constructed, stage by stage
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {sampleStages.map((stage) => (
            <div
              key={stage.number}
              className="group relative rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-all hover:shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={generateSceneSVG(stage.number, 6, "building", stage.title)}
                alt={`Stage ${stage.number}: ${stage.title}`}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                <p className="text-white text-xs font-medium truncate">
                  {stage.number}. {stage.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted mt-6 max-w-lg mx-auto">
          Each story shows the likely construction process as an animated sequence
          with explanations at your chosen level of detail.
        </p>
      </div>
    </section>
  );
}
