import { useSyncExternalStore } from "react";
import { z } from "zod";

const STORAGE_KEY = "moodboard:preferences:v1";
const LEGACY_SAVED_KEY = "moodboard:saved";

const preferencesSchema = z.object({
  savedStoryIds: z.array(z.string()),
  followedTopicIds: z.array(z.string()),
  hiddenTopicIds: z.array(z.string()),
  selectedCategory: z.string(),
  textScale: z.enum(["default", "large"]),
  reduceMotion: z.boolean(),
  mosaicScroll: z.number().nonnegative(),
  campusMosaicScroll: z.number().nonnegative(),
  referenceMosaicScroll: z.number().nonnegative(),
});

export type Preferences = z.infer<typeof preferencesSchema>;

const defaults: Preferences = {
  savedStoryIds: [],
  followedTopicIds: [],
  hiddenTopicIds: [],
  selectedCategory: "For you",
  textScale: "default",
  reduceMotion: false,
  mosaicScroll: 0,
  campusMosaicScroll: 0,
  referenceMosaicScroll: 0,
};

function readLegacySaved() {
  try {
    const value = JSON.parse(localStorage.getItem(LEGACY_SAVED_KEY) ?? "[]") as unknown;
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function readPreferences(): Preferences {
  if (typeof window === "undefined") return defaults;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaults, savedStoryIds: readLegacySaved() };
    return preferencesSchema.parse({ ...defaults, ...(JSON.parse(raw) as object) });
  } catch {
    return defaults;
  }
}

let snapshot = readPreferences();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    snapshot = readPreferences();
    emit();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function getPreferences() {
  return snapshot;
}

export function updatePreferences(
  update: Partial<Preferences> | ((current: Preferences) => Preferences),
) {
  const next = typeof update === "function" ? update(snapshot) : { ...snapshot, ...update };
  snapshot = preferencesSchema.parse(next);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  emit();
}

export function usePreferences() {
  return useSyncExternalStore(subscribe, getPreferences, getPreferences);
}
