import { z } from "zod";

export const createCourseBodySchema = z.object({
  name: z.string().trim().min(1),
});

export const cidParamsSchema = z.object({
  cid: z.coerce.number().int().positive(),
});

export const createAssessmentBodySchema = z.object({
  weight: z.number().min(0).max(100),
  mark: z.number().min(0).max(100).optional(),
});

export const cidAidParamsSchema = z.object({
  cid: z.coerce.number().int().positive(),
  aid: z.coerce.number().int().positive(),
});

export const patchAssessmentBodySchema = z.object({
  weight: z.number().min(0).max(100).optional(),
  mark: z.number().min(0).max(100).optional(),
});

export const gradeNeededQueryTargetSchema = z.object({
  target: z
    .string()
    .trim()
    .min(1)
    .transform(Number)
    .pipe(z.number().min(0).max(100)),
});
