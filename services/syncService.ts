import { checkConnection } from "@/utils/network";
import { getLocalCourses } from "../database/courses";
import { getLocalCourseTests } from "../database/courseTests";
import { getToken } from "../src/auth/storage";
import { syncCourses } from "./courseService";
import { syncCourseTestResults } from "./courseTestResultService";
import { syncCourseTests } from "./courseTestService";

export async function syncAll() {
  const token = await getToken();

  if (!token) {
    throw new Error("User is not logged in.");
  }

  const connected = await checkConnection();

  if (!connected) {
    throw new Error("No internet connection.");
  }

  // 3. Sync data
  await syncCourses();
  await syncCourseTests();

  const courses = await getLocalCourses();

  for (const course of courses as any[]) {
    const tests = await getLocalCourseTests();

    for (const test of tests as any[]) {
      if (test.course_id === course.crs_id) {
        await syncCourseTestResults(course.crs_id, test.crs_tst_id);
      }
    }
  }

  return {
    success: true,
    message: "Sync completed",
  };
}
