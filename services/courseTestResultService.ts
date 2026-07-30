import {
    deleteCourseTestResults,
    saveCourseTestResult,
} from "../database/courseTestResults";

import { getCourseTestResults } from "../src/api/courseTestResult";

export async function syncCourseTestResults(
  courseId: number,
  courseTestId: number,
) {
  try {
    console.log(
      `[SYNC COURSE TEST RESULTS] Course ${courseId} Test ${courseTestId}`,
    );

    const response = await getCourseTestResults(courseId, courseTestId);

    // Remove old local data for this test
    await deleteCourseTestResults(courseTestId);

    // Save the latest results
    for (const result of response.data) {
      await saveCourseTestResult(result);
    }

    console.log(
      `[SYNC COURSE TEST RESULTS] Saved ${response.data.length} records.`,
    );
  } catch (error) {
    console.log("[SYNC COURSE TEST RESULTS ERROR]", error);

    throw error;
  }
}
