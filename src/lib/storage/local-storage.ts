import type { SavedStory } from "@/types/story";
import type { StorageProvider, StoryStorageMeta } from "./types";

const STORIES_KEY = "builtstory_stories";
const INDEX_KEY = "builtstory_index";

function getIndex(): StoryStorageMeta[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoryStorageMeta[];
  } catch {
    return [];
  }
}

function saveIndex(index: StoryStorageMeta[]): void {
  localStorage.setItem(INDEX_KEY, JSON.stringify(index));
}

function getStoryKey(id: string): string {
  return `${STORIES_KEY}_${id}`;
}

export class LocalStorageProvider implements StorageProvider {
  saveStory(story: SavedStory): void {
    if (typeof window === "undefined") return;

    try {
      // Save full story
      localStorage.setItem(getStoryKey(story.id), JSON.stringify(story));

      // Update index
      const index = getIndex();
      const existing = index.findIndex((m) => m.id === story.id);
      const meta: StoryStorageMeta = {
        id: story.id,
        objectName: story.objectName,
        category: story.category,
        dateCreated: story.dateCreated,
        stageCount: story.story.totalStages,
        explanationLevel: story.settings.explanationLevel,
      };

      if (existing >= 0) {
        index[existing] = meta;
      } else {
        index.unshift(meta);
      }
      saveIndex(index);
    } catch (e) {
      if (e instanceof DOMException && e.name === "QuotaExceededError") {
        throw new Error(
          "Storage is full. Please delete some old stories to save new ones."
        );
      }
      throw e;
    }
  }

  getStory(id: string): SavedStory | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(getStoryKey(id));
      if (!raw) return null;
      return JSON.parse(raw) as SavedStory;
    } catch {
      return null;
    }
  }

  listStories(): StoryStorageMeta[] {
    return getIndex().sort(
      (a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
    );
  }

  deleteStory(id: string): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(getStoryKey(id));
    const index = getIndex().filter((m) => m.id !== id);
    saveIndex(index);
  }

  renameStory(id: string, newName: string): void {
    if (typeof window === "undefined") return;

    // Update index
    const index = getIndex();
    const meta = index.find((m) => m.id === id);
    if (meta) {
      meta.objectName = newName;
      saveIndex(index);
    }

    // Update full story
    const story = this.getStory(id);
    if (story) {
      story.objectName = newName;
      localStorage.setItem(getStoryKey(id), JSON.stringify(story));
    }
  }
}

// Singleton instance
let instance: LocalStorageProvider | null = null;

export function getStorageProvider(): StorageProvider {
  if (!instance) {
    instance = new LocalStorageProvider();
  }
  return instance;
}
