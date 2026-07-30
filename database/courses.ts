import { db } from "./database";

export async function saveCourse(course: any) {
  await db.runAsync(
    `
    INSERT INTO courses
    (
      crs_id,
      code,
      title,
      room,
      time,
      day,
      instructor_id,
      instructor_name,
      student_count,
      max_count,
      posted,
      synced_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

    ON CONFLICT(crs_id) DO UPDATE SET

      code = excluded.code,
      title = excluded.title,
      room = excluded.room,
      time = excluded.time,
      day = excluded.day,
      instructor_id = excluded.instructor_id,
      instructor_name = excluded.instructor_name,
      student_count = excluded.student_count,
      max_count = excluded.max_count,
      posted = excluded.posted,
      synced_at = excluded.synced_at

    `,
    [
      course.crs_id,
      course.code,
      course.title,
      course.room,
      course.time,
      course.day,
      course.instructor_id,
      course.instructor_name,
      course.student_count,
      course.max_count,
      course.posted ? 1 : 0,
      new Date().toISOString(),
    ],
  );
}

export async function getLocalCourses() {
  const courses = await db.getAllAsync(
    `
    SELECT *
    FROM courses
    ORDER BY code
    `,
  );

  return courses;
}

export async function getLocalCourseById(crsId: number) {
  const course = await db.getFirstAsync(
    `
    SELECT *
    FROM courses
    WHERE crs_id = ?
    `,
    [crsId],
  );

  return course;
}
