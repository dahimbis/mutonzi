"use client";

interface ImagePreviewProps {
  preview: string;
  fileName: string;
  onRemove: () => void;
}

export function ImagePreview({ preview, fileName, onRemove }: ImagePreviewProps) {
  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="relative rounded-2xl overflow-hidden border border-border shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview}
          alt={`Preview of ${fileName}`}
          className="w-full max-h-80 object-contain bg-gray-50"
        />

        {/* Overlay controls */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={onRemove}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm hover:bg-red-50 hover:text-red-600 transition-colors"
            aria-label="Remove image"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm text-muted truncate max-w-[200px]">{fileName}</p>
        <button
          onClick={onRemove}
          className="text-sm text-primary hover:text-primary-dark font-medium transition-colors"
        >
          Choose different image
        </button>
      </div>
    </div>
  );
}
