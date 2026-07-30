import { db } from "./database";

export async function saveCourseTest(courseTest: any) {
  console.log("[SAVE COURSE TEST]", courseTest);

  await db.runAsync(
    `
    INSERT INTO course_tests
    (
      crs_tst_id,
      crs_id,
      tst_id,
      title,
      deadline,
      duration,
      is_paper_only,
      synced_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)

    ON CONFLICT(crs_tst_id) DO UPDATE SET
      crs_id = excluded.crs_id,
      tst_id = excluded.tst_id,
      title = excluded.title,
      deadline = excluded.deadline,
      duration = excluded.duration,
      is_paper_only = excluded.is_paper_only,
      synced_at = excluded.synced_at
    `,
    [
      courseTest.crs_tst_id,
      courseTest.crs_id,
      courseTest.tst_id,
      courseTest.title,
      courseTest.deadline,
      courseTest.duration,
      courseTest.is_paper_only ? 1 : 0,
      new Date().toISOString(),
    ],
  );
}

export async function getLocalCourseTestById(testId: number) {
  const courseTest = await db.getFirstAsync(
    `
    SELECT *
    FROM course_tests
    WHERE crs_tst_id = ?
    `,
    [testId],
  );

  console.log("[LOCAL COURSE TEST]", courseTest);

  return courseTest;
}

export async function getLocalCourseTestByCourseId(courseId: number | string) {
  const courseTests = await db.getAllAsync(
    `
    SELECT *
    FROM course_tests
    WHERE crs_id = ?
    ORDER BY deadline
    `,
    [courseId],
  );

  return courseTests;
}

export async function getLocalCourseTests() {
  return await db.getAllAsync(
    `
    SELECT *
    FROM course_tests
    ORDER BY deadline
    `,
  );
}
