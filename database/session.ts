import { db } from "./database";

export async function createSession(user: {
  emp_id: number;
  firstname: string;
  lastname: string;
  email: string;
}) {
  await db.runAsync(`DELETE FROM app_session`);

  await db.runAsync(
    `
    INSERT INTO app_session (
      emp_id,
      firstname,
      lastname,
      email,
      logged_in_at
    )
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      user.emp_id,
      user.firstname,
      user.lastname,
      user.email,
      new Date().toISOString(),
    ],
  );
}

export async function getCurrentSession() {
  const session = await db.getFirstAsync(
    `
    SELECT *
    FROM app_session
    LIMIT 1
    `,
  );

  return session;
}

export async function clearSession() {
  await db.runAsync(
    `
    DELETE FROM app_session
    `,
  );
}
