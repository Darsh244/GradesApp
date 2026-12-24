import { Router, Request, Response } from "express";
import * as courseService from "../services/courseService";
import * as assessmentService from "../services/assessmentService";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.status(200).json(courseService.getCourses());
});

router.get("/:id", (req: Request, res: Response) => {
  const course = courseService.findCourse(Number(req.params.id));
  if (!course) {
    return res.status(404).json({ error: "course not found" });
  }
  res.status(200).json(course);
});

router.get("/:id/assessments", (req: Request, res: Response) => {
  const assessments = assessmentService.getAssessmentsWithCID(
    Number(req.params.id),
  );
  res.status(200).json(assessments);
});

router.post("/", (req: Request, res: Response) => {
  const course = courseService.addCourse(req.body.name);
  res.status(201).json(course);
});

router.delete("/:id", (req: Request, res: Response) => {
  const courseId = Number(req.params.id);
  const isCourseDeleted = courseService.deleteCourse(courseId);
  if (!isCourseDeleted) {
    return res.status(404).json({ error: "course not found" });
  }
  assessmentService.deleteAssessmentsForCourse(courseId);
  res.status(204).send();
});

export default router;
