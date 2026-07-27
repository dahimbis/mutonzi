"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { StoryPlayer } from "@/components/player/StoryPlayer";
import { getStorageProvider } from "@/lib/storage/local-storage";
import type { SavedStory } from "@/types/story";

export default function StoryPage() {
  const params = useParams();
  const router = useRouter();
  const [story, setStory] = useState<SavedStory | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;
    if (!id) {
      router.push("/stories");
      return;
    }

    const storage = getStorageProvider();
    const loaded = storage.getStory(id);

    if (!loaded) {
      router.push("/stories");
      return;
    }

    setStory(loaded);
    setLoading(false);
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin mx-auto mb-4" />
          <p className="text-muted">Loading story...</p>
        </div>
      </div>
    );
  }

  if (!story) return null;

  return <StoryPlayer story={story} />;
}
