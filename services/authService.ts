import { clearSession, createSession } from "../database/session";
import { login, logoutApi } from "../src/api/auth";

import { clearAuth, saveAuth } from "../src/auth/storage";

export async function loginUser(username: string, password: string) {
  const data = await login(username, password);

  await saveAuth(data.token, data.employee.emp_id);
  await createSession({
    emp_id: data.employee.emp_id,
    firstname: data.employee.firstname,
    lastname: data.employee.lastname,
    email: data.employee.email,
  });
  return data;
}

export async function logoutUser() {
  try {
    await logoutApi();
  } catch (error) {
    console.log("API logout failed:", error);
  }

  //clear mobile session
  await clearSession();
  //clear secure storage
  await clearAuth();
}
