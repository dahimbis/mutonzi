import type { CertaintyLevel } from "@/types/story";

interface CertaintyBadgeProps {
  certainty: CertaintyLevel;
  className?: string;
}

const config: Record<CertaintyLevel, { label: string; color: string }> = {
  "common-process": {
    label: "Common process",
    color: "bg-green-100 text-green-700 border-green-200",
  },
  likely: {
    label: "Likely",
    color: "bg-amber-100 text-amber-700 border-amber-200",
  },
  uncertain: {
    label: "Uncertain",
    color: "bg-orange-100 text-orange-700 border-orange-200",
  },
};

export function CertaintyBadge({ certainty, className = "" }: CertaintyBadgeProps) {
  const { label, color } = config[certainty];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${color} ${className}`}
    >
      {label}
    </span>
  );
}
