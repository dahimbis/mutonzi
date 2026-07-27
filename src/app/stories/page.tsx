"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getStorageProvider } from "@/lib/storage/local-storage";
import type { StoryStorageMeta } from "@/lib/storage/types";

export default function StoriesPage() {
  const router = useRouter();
  const [stories, setStories] = useState<StoryStorageMeta[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    const storage = getStorageProvider();
    setStories(storage.listStories());
  }, []);

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const storage = getStorageProvider();
    storage.deleteStory(id);
    setStories(stories.filter((s) => s.id !== id));
  };

  const handleRename = (id: string) => {
    if (!editName.trim()) return;
    const storage = getStorageProvider();
    storage.renameStory(id, editName.trim());
    setStories(
      stories.map((s) => (s.id === id ? { ...s, objectName: editName.trim() } : s))
    );
    setEditingId(null);
  };

  const startEditing = (id: string, currentName: string) => {
    setEditingId(id);
    setEditName(currentName);
  };

  if (stories.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2">No stories yet</h1>
          <p className="text-muted mb-6">
            Your generated construction stories will appear here. Create your first one!
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-all shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Create Your First Story
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">My Stories</h1>
            <p className="text-sm text-muted mt-1">
              {stories.length} {stories.length === 1 ? "story" : "stories"} saved
            </p>
          </div>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary-dark transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            New Story
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stories.map((s) => (
            <div
              key={s.id}
              className="bg-surface rounded-2xl border border-border overflow-hidden hover:shadow-md transition-all group"
            >
              {/* Card body - clickable */}
              <button
                onClick={() => router.push(`/story/${s.id}`)}
                className="w-full text-left p-5"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {s.category}
                  </span>
                  <span className="text-xs text-muted">
                    {s.stageCount} stages
                  </span>
                </div>

                {editingId === s.id ? (
                  <div onClick={(e) => e.stopPropagation()}>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleRename(s.id);
                        if (e.key === "Escape") setEditingId(null);
                      }}
                      className="w-full px-2 py-1 border border-primary rounded text-sm"
                      autoFocus
                    />
                    <div className="flex gap-1 mt-1">
                      <button
                        onClick={() => handleRename(s.id)}
                        className="text-xs text-primary font-medium"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="text-xs text-muted"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <h3 className="font-semibold text-foreground line-clamp-2 mb-1">
                    {s.objectName}
                  </h3>
                )}

                <p className="text-xs text-muted">
                  {new Date(s.dateCreated).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                  {" · "}
                  {s.explanationLevel} level
                </p>
              </button>

              {/* Actions */}
              <div className="border-t border-border px-5 py-2.5 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => startEditing(s.id, s.objectName)}
                  className="text-xs text-muted hover:text-foreground font-medium transition-colors"
                >
                  Rename
                </button>
                <button
                  onClick={() => handleDelete(s.id, s.objectName)}
                  className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
