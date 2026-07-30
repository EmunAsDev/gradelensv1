import { saveCourse } from "../database/courses";
import { getCourses } from "../src/api/course";

export async function syncCourses() {
  try {
    const response = await getCourses();

    for (const course of response.data) {
      await saveCourse(course);
    }
  } catch (error) {
    console.log("[SYNC:COURSES] failed:", error);
    throw error;
  }
}
