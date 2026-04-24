import { SQLiteDatabase } from "expo-sqlite";

import { schema } from "./schema";

export async function runMigrations(db: SQLiteDatabase) {
  await db.execAsync(schema);
}
