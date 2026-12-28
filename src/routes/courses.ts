import { Router, Request, Response } from "express";
import * as courseService from "../services/courseService";
import * as assessmentService from "../services/assessmentService";
import * as grades from "../lib/grades";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  res.status(200).json(await courseService.getCourses());
});

router.post("/", async (req: Request, res: Response) => {
  const course = await courseService.addCourse(req.body.name);
  res.status(201).json(course);
});

router.get("/:cid", async (req: Request, res: Response) => {
  const course = await courseService.findCourse(Number(req.params.cid));
  if (!course) {
    return res.status(404).json({ error: "course not found" });
  }
  res.status(200).json(course);
});

router.delete("/:cid", async (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!(await courseService.isValidCourse(cid))) {
    return res.status(404).json({ error: "course not found" });
  }

  await courseService.deleteCourse(cid);
  await assessmentService.deleteAssessmentsForCourse(cid);
  res.status(204).send();
});

// assessments
router.get("/:cid/assessments", async (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!(await courseService.isValidCourse(cid))) {
    return res.status(404).json({ error: "course not found" });
  }

  const assessments = await assessmentService.getAssessmentsWithCID(cid);
  res.status(200).json(assessments);
});

router.post("/:cid/assessments", async (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!(await courseService.isValidCourse(cid))) {
    return res.status(404).json({ error: "course not found" });
  }
  const { weight, mark } = req.body;
  const assessment = await assessmentService.addAssessment(
    cid,
    weight,
    mark === undefined ? null : mark,
  );
  res.status(201).json(assessment);
});

router.patch("/:cid/assessments/:aid", async (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!(await courseService.isValidCourse(cid))) {
    return res.status(404).json({ error: "course not found" });
  }

  const { weight, mark } = req.body;
  const assessment = await assessmentService.findAssessmentWithAID(
    Number(req.params.aid),
  );
  if (!assessment || assessment.cid !== cid) {
    return res.status(404).json({ error: "assessment not found" });
  }
  if (weight !== undefined)
    await assessmentService.updateWeight(assessment.aid, weight);
  if (mark !== undefined)
    await assessmentService.updateMark(assessment.aid, mark);
  res.status(200).json(assessment); // TODO: send the new assessment
});

router.delete("/:cid/assessments/:aid", async (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!(await courseService.isValidCourse(cid))) {
    return res.status(404).json({ error: "course not found" });
  }

  const aid = Number(req.params.aid);
  const assessment = await assessmentService.findAssessmentWithAID(aid);
  if (!assessment || assessment.cid !== cid) {
    return res.status(404).json({ error: "assessment not found" });
  }
  await assessmentService.deleteAssessmentWithAID(aid);
  res.status(204).send();
});

//grades
router.get("/:cid/grade", async (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!(await courseService.isValidCourse(cid))) {
    return res.status(404).json({ error: "course not found" });
  }

  const assessments = await assessmentService.getAssessmentsWithCID(cid);
  const currentAverage = grades.currentAverage(assessments);
  const pointsEarned = grades.pointsEarned(assessments);
  res.status(200).json({ currentAverage, pointsEarned });
});

router.get("/:cid/grade/needed", async (req: Request, res: Response) => {
  const cid = Number(req.params.cid);
  if (!(await courseService.isValidCourse(cid))) {
    return res.status(404).json({ error: "course not found" });
  }
  const target = Number(req.query.target);
  if (Number.isNaN(target)) {
    return res.status(400).json({ error: "target must be a number" });
  }
  const assessments = await assessmentService.getAssessmentsWithCID(cid);
  const required = grades.requiredAverage(assessments, target);
  res.status(200).json({ required });
});

export default router;
