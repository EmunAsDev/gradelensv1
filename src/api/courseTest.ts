import { apiClient } from "./client";

export async function getCourseTests(courseId: number | string) {
  return apiClient(`/api/courses/${courseId}/tests`);
}
