import { Router, Request, Response } from "express";
import * as courseService from "../services/courseService";
import * as assessmentService from "../services/assessmentService";
import * as grades from "../lib/grades";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.status(200).json(courseService.getCourses());
});

router.post("/", (req: Request, res: Response) => {
  const course = courseService.addCourse(req.body.name);
  res.status(201).json(course);
});

router.get("/:cid", (req: Request, res: Response) => {
  const course = courseService.findCourse(Number(req.params.cid));
  if (!course) {
    return res.status(404).json({ error: "course not found" });
  }
  res.status(200).json(course);
});

router.delete("/:cid", (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!courseService.isValidCourse(cid)) {
    return res.status(404).json({ error: "course not found" });
  }

  courseService.deleteCourse(cid);
  assessmentService.deleteAssessmentsForCourse(cid);
  res.status(204).send();
});

// assessments
router.get("/:cid/assessments", (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!courseService.isValidCourse(cid)) {
    return res.status(404).json({ error: "course not found" });
  }

  const assessments = assessmentService.getAssessmentsWithCID(cid);
  res.status(200).json(assessments);
});

router.post("/:cid/assessments", (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!courseService.isValidCourse(cid)) {
    return res.status(404).json({ error: "course not found" });
  }
  const { weight, mark } = req.body;
  const assessment = assessmentService.addAssessment(
    cid,
    weight,
    mark === undefined ? null : mark,
  );
  res.status(201).json(assessment);
});

router.patch("/:cid/assessments/:aid", (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!courseService.isValidCourse(cid)) {
    return res.status(404).json({ error: "course not found" });
  }

  const { weight, mark } = req.body;
  const assessment = assessmentService.findAssessmentWithAID(
    Number(req.params.aid),
  );
  if (!assessment || assessment.cid !== cid) {
    return res.status(404).json({ error: "assessment not found" });
  }
  if (weight !== undefined) assessmentService.updateWeight(assessment, weight);
  if (mark !== undefined) assessmentService.updateMark(assessment, mark);
  res.status(200).json(assessment);
});

router.delete("/:cid/assessments/:aid", (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!courseService.isValidCourse(cid)) {
    return res.status(404).json({ error: "course not found" });
  }

  const aid = Number(req.params.aid);
  const assessment = assessmentService.findAssessmentWithAID(aid);
  if (!assessment || assessment.cid !== cid) {
    return res.status(404).json({ error: "assessment not found" });
  }
  assessmentService.deleteAssessmentWithAID(aid);
  res.status(204).send();
});

//grades
router.get("/:cid/grade", (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!courseService.isValidCourse(cid)) {
    return res.status(404).json({ error: "course not found" });
  }

  const assessments = assessmentService.getAssessmentsWithCID(cid);
  const currentAverage = grades.currentAverage(assessments);
  const pointsEarned = grades.pointsEarned(assessments);
  res.status(200).json({ currentAverage, pointsEarned });
});

router.get("/:cid/grade/needed", (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!courseService.isValidCourse(cid)) {
    return res.status(404).json({ error: "course not found" });
  }
  const target = Number(req.query.target);
  if (Number.isNaN(target)) {
    return res.status(400).json({ error: "target must be a number" });
  }
  const assessments = assessmentService.getAssessmentsWithCID(cid);
  const required = grades.requiredAverage(assessments, target);
  res.status(200).json({ required });
});

export default router;
