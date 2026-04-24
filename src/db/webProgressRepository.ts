import {
  SessionHistoryEntry,
  UserCourseProgress,
  UserSpeciesProgress,
} from "../types/domain";

const SPECIES_PROGRESS_KEY = "duo-birdy.species-progress";
const COLLECTION_PROGRESS_KEY = "duo-birdy.collection-progress";
const SESSION_HISTORY_KEY = "duo-birdy.session-history";

type SpeciesProgressMap = Record<string, UserSpeciesProgress>;
type CollectionProgressMap = Record<string, UserCourseProgress>;
type SessionHistoryMap = Record<string, SessionHistoryEntry[]>;

function readJson<T>(key: string, fallback: T): T {
  if (typeof localStorage === "undefined") {
    return fallback;
  }

  const rawValue = localStorage.getItem(key);
  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof localStorage === "undefined") {
    return;
  }

  localStorage.setItem(key, JSON.stringify(value));
}

export async function getSpeciesProgress() {
  const progressMap = readJson<SpeciesProgressMap>(SPECIES_PROGRESS_KEY, {});
  return Object.values(progressMap).sort((left, right) => left.speciesId.localeCompare(right.speciesId));
}

export async function upsertSpeciesProgress(progress: UserSpeciesProgress) {
  const progressMap = readJson<SpeciesProgressMap>(SPECIES_PROGRESS_KEY, {});
  progressMap[progress.speciesId] = progress;
  writeJson(SPECIES_PROGRESS_KEY, progressMap);
}

export async function getCollectionProgress(collectionId: string) {
  const progressMap = readJson<CollectionProgressMap>(COLLECTION_PROGRESS_KEY, {});
  return (
    progressMap[collectionId] ?? {
      collectionId,
      currentLevel: 1,
      streak: 0,
      updatedAt: null,
      xp: 0,
    }
  );
}

export async function upsertCollectionProgress(progress: UserCourseProgress) {
  const progressMap = readJson<CollectionProgressMap>(COLLECTION_PROGRESS_KEY, {});
  progressMap[progress.collectionId] = progress;
  writeJson(COLLECTION_PROGRESS_KEY, progressMap);
}

export async function addSessionHistory(entry: SessionHistoryEntry) {
  const historyMap = readJson<SessionHistoryMap>(SESSION_HISTORY_KEY, {});
  const currentEntries = historyMap[entry.collectionId] ?? [];
  historyMap[entry.collectionId] = [entry, ...currentEntries];
  writeJson(SESSION_HISTORY_KEY, historyMap);
}

export async function getSessionHistory(collectionId: string) {
  const historyMap = readJson<SessionHistoryMap>(SESSION_HISTORY_KEY, {});
  return historyMap[collectionId] ?? [];
}
