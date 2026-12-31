import type { RequestHandler } from "express";
import { findCourse } from "../services/courseService";

export const validateCourse: RequestHandler = async (req, res, next) => {
  const course = await findCourse(Number(req.params.cid), res.locals.userId);
  if (!course) {
    res.status(404).json({ error: "course not found" });
    return;
  }
  res.locals.courseId = Number(req.params.cid);
  next();
};
