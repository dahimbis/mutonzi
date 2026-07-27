import type { SavedStory } from "@/types/story";

export interface StoryStorageMeta {
  id: string;
  objectName: string;
  category: string;
  dateCreated: string;
  stageCount: number;
  explanationLevel: string;
}

export interface StorageProvider {
  saveStory(story: SavedStory): void;
  getStory(id: string): SavedStory | null;
  listStories(): StoryStorageMeta[];
  deleteStory(id: string): void;
  renameStory(id: string, newName: string): void;
}
