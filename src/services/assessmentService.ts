import { db } from "../prisma/db";
import type { Models } from "../prisma/contract";
export type Assessment = Omit<Models.public_Assessment, "course">;

export async function updateWeight(id: number, w: number) {
  await db.orm.public.Assessment.where({ aid: id }).updateFirst({ weight: w });
}

export async function updateMark(id: number, m: number) {
  await db.orm.public.Assessment.where({ aid: id }).updateFirst({ mark: m });
}

export async function getAssessmentsWithCID(id: number): Promise<Assessment[]> {
  return db.orm.public.Assessment.where({ cid: id }).all();
}

export async function findAssessmentWithAID(
  id: number,
): Promise<Assessment | null> {
  return db.orm.public.Assessment.where({ aid: id }).first();
}

export async function addAssessment(
  cid: number,
  weight: number,
  mark: number | null,
): Promise<Assessment> {
  const assessment = await db.orm.public.Assessment.create({
    cid: cid,
    weight: weight,
    mark: mark,
  });
  return assessment;
}

export async function deleteAssessmentWithAID(id: number) {
  await db.orm.public.Assessment.where({ aid: id }).deleteFirst();
}

export async function deleteAssessmentsForCourse(id: number) {
  await db.orm.public.Assessment.where({ cid: id }).deleteAll();
}
