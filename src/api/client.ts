import { getToken } from "../auth/storage";
import { API_URL } from "../config/api";

export async function apiClient(endpoint: string, options: RequestInit = {}) {
  const token = await getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,

    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",

      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),

      ...options.headers,
    },
  });

  const text = await response.text();

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    console.log("RAW SERVER RESPONSE:", text);
    throw new Error("Server returned invalid response");
  }

  if (!response.ok) {
    console.log("[API] status:", response.status, "endpoint:", endpoint);

    console.log("[API] body:", JSON.stringify(data));

    throw new Error(data.message || "API request failed");
  }

  return data;
}
