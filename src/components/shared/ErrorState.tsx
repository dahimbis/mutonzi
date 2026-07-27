"use client";

import Link from "next/link";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  showHome?: boolean;
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  showHome = true,
}: ErrorStateProps) {
  return (
    <div className="w-full max-w-md mx-auto text-center py-12 px-4">
      <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-500 flex items-center justify-center mx-auto mb-4">
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      </div>

      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted text-sm mb-6 leading-relaxed">{message}</p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-6 py-2.5 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-all"
          >
            Try Again
          </button>
        )}
        {showHome && (
          <Link
            href="/"
            className="px-6 py-2.5 bg-surface border border-border rounded-xl font-medium hover:border-primary/30 transition-all"
          >
            Go Home
          </Link>
        )}
      </div>
    </div>
  );
}
