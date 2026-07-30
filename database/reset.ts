import { db } from "./database";
import { initializeDatabase } from "./init";

export async function resetDatabase() {
  await db.execAsync(`
    DROP TABLE IF EXISTS app_session;
  `);

  await initializeDatabase();

  console.log("Database reset successfully.");
}
