"use client";

import { ErrorState } from "@/components/shared/ErrorState";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <ErrorState
        title="Unexpected error"
        message={error.message || "Something went wrong. Please try again."}
        onRetry={reset}
      />
    </div>
  );
}
