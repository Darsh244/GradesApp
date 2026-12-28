import { db } from "../prisma/db";
import type { Models } from "../prisma/contract";
export type Course = Omit<Models.public_Course, "assessments">;

export async function getCourses(): Promise<Course[]> {
  return db.orm.public.Course.all();
}

export async function findCourse(id: number): Promise<Course | null> {
  return db.orm.public.Course.where({ id }).first();
}

export async function isValidCourse(id: number): Promise<boolean> {
  return (await findCourse(id)) !== null;
}

export async function addCourse(cname: string): Promise<Course> {
  const course = await db.orm.public.Course.create({
    name: cname,
  });
  return course;
}

export async function deleteCourse(id: number) {
  await db.orm.public.Course.where({ id }).deleteAll();
}
