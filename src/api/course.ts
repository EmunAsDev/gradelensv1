import { apiClient } from "./client";

export async function getCourses() {
  return apiClient("/api/courses");
}
