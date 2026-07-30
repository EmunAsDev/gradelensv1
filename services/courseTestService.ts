import { getLocalCourses } from "../database/courses";
import { saveCourseTest } from "../database/courseTests";
import { getCourseTests } from "../src/api/courseTest";

export async function syncCourseTests() {
  const courses = await getLocalCourses();

  let count = 0;

  for (const course of courses as any[]) {
    try {
      const response = await getCourseTests(course.crs_id);

      for (const courseTest of response.data) {
        await saveCourseTest(courseTest);
        count++;
      }
    } catch (error) {
      console.log(
        `[SYNC:COURSE_TESTS] failed for course crs_id=${course.crs_id}:`,
        error,
      );

      throw error;
    }
  }

  console.log(`[SYNC:COURSE_TESTS] saved ${count} tests`);

  return count;
}
