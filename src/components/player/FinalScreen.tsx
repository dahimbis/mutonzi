"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { BuildStory } from "@/types/story";

interface FinalScreenProps {
  story: BuildStory;
  lastIllustration: string;
  onReplay: () => void;
  onShare: () => void;
}

export function FinalScreen({
  story,
  lastIllustration,
  onReplay,
  onShare,
}: FinalScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Completed illustration */}
      <div className="rounded-2xl overflow-hidden border border-border shadow-sm mb-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={lastIllustration}
          alt={`Completed ${story.objectName}`}
          className="w-full aspect-[4/3] object-contain bg-gray-50"
        />
      </div>

      {/* Summary */}
      <div className="bg-surface rounded-2xl border border-border p-6 mb-6">
        <h3 className="text-xl font-bold text-center mb-4">
          Story Complete!
        </h3>
        <p className="text-center text-muted mb-6">
          The full construction story of a <strong>{story.objectName}</strong>
        </p>

        {/* Stage list */}
        <div className="space-y-2 mb-6">
          {story.stages.map((stage) => (
            <div
              key={stage.stageNumber}
              className="flex items-center gap-3 p-2 rounded-lg bg-gray-50"
            >
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                {stage.stageNumber}
              </span>
              <span className="text-sm text-foreground">{stage.title}</span>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Note:</strong> This story is an AI-generated reconstruction
            of how objects or structures of this type are commonly built. The
            exact process may differ based on location, era, manufacturer, and
            specific materials used.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onReplay}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
          </svg>
          Replay Story
        </button>

        <Link
          href="/create"
          className="flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border rounded-xl font-medium hover:border-primary/30 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Story
        </Link>

        <button
          onClick={onShare}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border rounded-xl font-medium hover:border-primary/30 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
          </svg>
          Share
        </button>

        <Link
          href="/stories"
          className="flex items-center justify-center gap-2 px-4 py-3 bg-surface border border-border rounded-xl font-medium hover:border-primary/30 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          My Stories
        </Link>
      </div>
    </motion.div>
  );
}
