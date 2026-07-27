"use client";

interface ProgressIndicatorProps {
  currentStage: number;
  totalStages: number;
  onJump: (stage: number) => void;
}

export function ProgressIndicator({
  currentStage,
  totalStages,
  onJump,
}: ProgressIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: totalStages }, (_, i) => (
        <button
          key={i}
          onClick={() => onJump(i)}
          className={`transition-all rounded-full ${
            i === currentStage
              ? "w-8 h-2.5 bg-primary"
              : i < currentStage
              ? "w-2.5 h-2.5 bg-primary/40 hover:bg-primary/60"
              : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
          }`}
          aria-label={`Go to stage ${i + 1}`}
          aria-current={i === currentStage ? "step" : undefined}
        />
      ))}
    </div>
  );
}
