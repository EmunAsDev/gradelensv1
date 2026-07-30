import * as SecureStore from "expo-secure-store";

export async function saveAuth(token: string, employeeId: number) {
  await SecureStore.setItemAsync("auth_token", token);
  await SecureStore.setItemAsync("employee_id", String(employeeId));
}

export async function getToken() {
  return await SecureStore.getItemAsync("auth_token");
}

export async function getEmployeeId() {
  return await SecureStore.getItemAsync("employee_id");
}

export async function clearAuth() {
  await SecureStore.deleteItemAsync("auth_token");
  await SecureStore.deleteItemAsync("employee_id");
}
