import { SQLiteDatabase } from "expo-sqlite";

import {
  SessionHistoryEntry,
  UserCourseProgress,
  UserSpeciesProgress,
} from "../types/domain";

type SpeciesProgressRow = {
  species_id: string;
  attempts: number;
  correct: number;
  mastery: number;
  last_seen_at: string | null;
};

type CollectionProgressRow = {
  collection_id: string;
  xp: number;
  streak: number;
  current_level: number;
  updated_at: string | null;
};

type SessionHistoryRow = {
  id: string;
  collection_id: string;
  score: number;
  total: number;
  created_at: string;
};

export async function getSpeciesProgress(db: SQLiteDatabase) {
  const rows = await db.getAllAsync<SpeciesProgressRow>("SELECT * FROM species_progress ORDER BY species_id");
  return rows.map(mapSpeciesProgressRow);
}

export async function upsertSpeciesProgress(
  db: SQLiteDatabase,
  progress: UserSpeciesProgress
) {
  await db.runAsync(
    `INSERT INTO species_progress (species_id, attempts, correct, mastery, last_seen_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(species_id) DO UPDATE SET
       attempts = excluded.attempts,
       correct = excluded.correct,
       mastery = excluded.mastery,
       last_seen_at = excluded.last_seen_at`,
    progress.speciesId,
    progress.attempts,
    progress.correct,
    progress.mastery,
    progress.lastSeenAt
  );
}

export async function getCollectionProgress(db: SQLiteDatabase, collectionId: string) {
  const row = await db.getFirstAsync<CollectionProgressRow>(
    "SELECT * FROM collection_progress WHERE collection_id = ?",
    collectionId
  );

  if (!row) {
    return {
      collectionId,
      currentLevel: 1,
      streak: 0,
      updatedAt: null,
      xp: 0,
    } satisfies UserCourseProgress;
  }

  return mapCollectionProgressRow(row);
}

export async function upsertCollectionProgress(
  db: SQLiteDatabase,
  progress: UserCourseProgress
) {
  await db.runAsync(
    `INSERT INTO collection_progress (collection_id, xp, streak, current_level, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(collection_id) DO UPDATE SET
       xp = excluded.xp,
       streak = excluded.streak,
       current_level = excluded.current_level,
       updated_at = excluded.updated_at`,
    progress.collectionId,
    progress.xp,
    progress.streak,
    progress.currentLevel,
    progress.updatedAt
  );
}

export async function addSessionHistory(db: SQLiteDatabase, entry: SessionHistoryEntry) {
  await db.runAsync(
    "INSERT INTO session_history (id, collection_id, score, total, created_at) VALUES (?, ?, ?, ?, ?)",
    entry.id,
    entry.collectionId,
    entry.score,
    entry.total,
    entry.createdAt
  );
}

export async function getSessionHistory(db: SQLiteDatabase, collectionId: string) {
  const rows = await db.getAllAsync<SessionHistoryRow>(
    "SELECT * FROM session_history WHERE collection_id = ? ORDER BY created_at DESC",
    collectionId
  );
  return rows.map(mapSessionHistoryRow);
}

function mapSpeciesProgressRow(row: SpeciesProgressRow): UserSpeciesProgress {
  return {
    speciesId: row.species_id,
    attempts: row.attempts,
    correct: row.correct,
    mastery: row.mastery,
    lastSeenAt: row.last_seen_at,
  };
}

function mapCollectionProgressRow(row: CollectionProgressRow): UserCourseProgress {
  return {
    collectionId: row.collection_id,
    currentLevel: row.current_level,
    streak: row.streak,
    updatedAt: row.updated_at,
    xp: row.xp,
  };
}

function mapSessionHistoryRow(row: SessionHistoryRow): SessionHistoryEntry {
  return {
    id: row.id,
    collectionId: row.collection_id,
    createdAt: row.created_at,
    score: row.score,
    total: row.total,
  };
}
