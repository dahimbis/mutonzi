interface ConfidenceIndicatorProps {
  confidence: number;
}

function getConfidenceConfig(confidence: number) {
  if (confidence >= 0.8) {
    return { label: "High confidence", color: "bg-green-500", textColor: "text-green-700" };
  }
  if (confidence >= 0.5) {
    return { label: "Medium confidence", color: "bg-amber-500", textColor: "text-amber-700" };
  }
  return { label: "Low confidence", color: "bg-red-500", textColor: "text-red-700" };
}

export function ConfidenceIndicator({ confidence }: ConfidenceIndicatorProps) {
  const { label, color, textColor } = getConfidenceConfig(confidence);
  const percentage = Math.round(confidence * 100);

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className={`text-sm font-medium ${textColor}`}>
        {percentage}% · {label}
      </span>
    </div>
  );
}
