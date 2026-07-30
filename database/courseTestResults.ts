import { db } from "./database";

export async function saveCourseTestResult(result: any) {
  await db.runAsync(
    `
    INSERT INTO course_test_results
    (
      crs_tst_id,
      student_id_no,
      student_name,
      final_score,
      status,
      synced_at
    )

    VALUES (?, ?, ?, ?, ?, ?)


    ON CONFLICT(
      crs_tst_id,
      student_id_no
    )

    DO UPDATE SET

      student_name = excluded.student_name,
      final_score = excluded.final_score,
      status = excluded.status,
      synced_at = excluded.synced_at

    `,
    [
      result.crs_tst_id,
      result.student_id_no,
      result.student_name,
      result.final_score,
      result.status,
      new Date().toISOString(),
    ],
  );
}

export async function getCourseTestResult(courseTestId: number) {
  return await db.getAllAsync(
    `
    SELECT *
    FROM course_test_results
    WHERE crs_tst_id = ?
    ORDER BY student_name
    `,
    [courseTestId],
  );
}

export async function deleteCourseTestResults(courseTestId: number) {
  await db.runAsync(
    `
    DELETE FROM course_test_results
    WHERE crs_tst_id = ?
    `,
    [courseTestId],
  );
}
