import { Router, Request, Response } from "express";
import * as courseService from "../services/courseService";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json(courseService.getCourses());
});

router.get("/:id", (req: Request, res: Response) => {
  const course = courseService.findCourse(Number(req.params.id));
  if (!course) {
    return res.status(404).json({ error: "course not found" });
  }
  res.json(course);
});

router.post("/", (req: Request, res: Response) => {
  const course = courseService.addCourse(req.body.name);
  res.status(201).json(course);
});

router.delete("/:id", (req: Request, res: Response) => {
  const deleted = courseService.deleteCourse(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: "course not found" });
  }
  res.status(204).send();
});

export default router;
