import { db } from "../prisma/db";
import type { Models } from "../prisma/contract";
export type Course = Omit<Models.public_Course, "assessments" | "user">;

export async function getCourses(userId: number): Promise<Course[]> {
  return db.orm.public.Course.where({ uid: userId }).all();
}

export async function findCourse(
  courseId: number,
  userId: number,
): Promise<Course | null> {
  return db.orm.public.Course.where({ id: courseId, uid: userId }).first();
}

export async function addCourse(
  cname: string,
  userId: number,
): Promise<Course> {
  const course = await db.orm.public.Course.create({
    name: cname,
    uid: userId,
  });
  return course;
}

export async function deleteCourse(courseId: number, userId: number) {
  await db.orm.public.Course.where({ id: courseId, uid: userId }).deleteAll();
}
