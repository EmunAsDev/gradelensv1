import { db } from "./database";

export async function initializeDatabase() {
  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS app_session (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      emp_id INTEGER NOT NULL,
      firstname TEXT NOT NULL,
      lastname TEXT NOT NULL,
      email TEXT NOT NULL,
      logged_in_at TEXT NOT NULL
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      crs_id INTEGER UNIQUE NOT NULL,

      code TEXT,
      title TEXT,
      room TEXT,
      time TEXT,
      day TEXT,

      instructor_id INTEGER,
      instructor_name TEXT,

      student_count INTEGER,
      max_count INTEGER,

      posted INTEGER,

      synced_at TEXT
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS course_tests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      crs_tst_id INTEGER UNIQUE NOT NULL,
      crs_id INTEGER NOT NULL,
      tst_id INTEGER,
      title TEXT,
      deadline TEXT,
      duration INTEGER,
      is_paper_only INTEGER,

      synced_at TEXT,

      FOREIGN KEY(crs_id)
      REFERENCES courses(crs_id)
      ON DELETE CASCADE
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS course_test_results (

      id INTEGER PRIMARY KEY AUTOINCREMENT,
      crs_tst_id INTEGER NOT NULL,
      student_id_no TEXT NOT NULL,
      student_name TEXT,
      final_score REAL,
      status TEXT,
      synced_at TEXT,

      UNIQUE(
        crs_tst_id,
        student_id_no
      ),

      FOREIGN KEY(crs_tst_id)
      REFERENCES course_tests(crs_tst_id)
      ON DELETE CASCADE

    );
  `);

  console.log("Database initialized");
}
