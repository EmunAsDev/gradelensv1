import { apiClient } from "./client";

export async function login(username: string, password: string) {
  return apiClient("/api/login", {
    method: "POST",

    body: JSON.stringify({
      emp_user_name: username,
      password: password,
    }),
  });
}

export async function logoutApi() {
  return apiClient("/api/logout", {
    method: "POST",
  });
}
