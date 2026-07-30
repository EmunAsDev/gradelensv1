import { apiClient } from "./client";

export async function getCourseTestResults(
  courseId: number | string,
  courseTestId: number | string,
) {
  return apiClient(`/api/courses/${courseId}/tests/${courseTestId}/results`);
}
