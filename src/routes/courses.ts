import { Router, Request, Response } from "express";
import {
  createCourseBodySchema,
  cidParamsSchema,
  createAssessmentBodySchema,
  cidAidParamsSchema,
  patchAssessmentBodySchema,
  gradeNeededQueryTargetSchema,
} from "../schemas/courseSchemas";

import {
  validateBody,
  validateParams,
  validateQuery,
} from "../middleware/coursesMiddlewares";
import * as courseService from "../services/courseService";
import * as assessmentService from "../services/assessmentService";
import * as grades from "../lib/grades";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  res.status(200).json(await courseService.getCourses());
});

router.post(
  "/",
  validateBody(createCourseBodySchema),
  async (req: Request, res: Response) => {
    const course = await courseService.addCourse(req.body.name);
    res.status(201).json(course);
  },
);

router.get(
  "/:cid",
  validateParams(cidParamsSchema),
  async (req: Request, res: Response) => {
    const course = await courseService.findCourse(Number(req.params.cid));
    if (!course) {
      res.status(404).json({ error: "course not found" });
      return;
    }
    res.status(200).json(course);
  },
);

router.delete(
  "/:cid",
  validateParams(cidParamsSchema),
  async (req: Request, res: Response) => {
    const cid = Number(req.params.cid);
    if (!(await courseService.isValidCourse(cid))) {
      res.status(404).json({ error: "course not found" });
      return;
    }

    await courseService.deleteCourse(cid);
    res.status(204).send();
  },
);

// assessments
router.get(
  "/:cid/assessments",
  validateParams(cidParamsSchema),
  async (req: Request, res: Response) => {
    const cid = Number(req.params.cid);
    if (!(await courseService.isValidCourse(cid))) {
      res.status(404).json({ error: "course not found" });
      return;
    }

    const assessments = await assessmentService.getAssessmentsWithCID(cid);
    res.status(200).json(assessments);
  },
);

router.post(
  "/:cid/assessments",
  validateParams(cidParamsSchema),
  validateBody(createAssessmentBodySchema),
  async (req: Request, res: Response) => {
    const cid = Number(req.params.cid);
    if (!(await courseService.isValidCourse(cid))) {
      res.status(404).json({ error: "course not found" });
      return;
    }
    const { weight, mark } = req.body;
    const assessment = await assessmentService.addAssessment(
      cid,
      weight,
      mark === undefined ? null : mark,
    );
    res.status(201).json(assessment);
  },
);

router.patch(
  "/:cid/assessments/:aid",
  validateParams(cidAidParamsSchema),
  validateBody(patchAssessmentBodySchema),
  async (req: Request, res: Response) => {
    const cid = Number(req.params.cid);
    if (!(await courseService.isValidCourse(cid))) {
      res.status(404).json({ error: "course not found" });
      return;
    }

    const { weight, mark } = req.body;
    const aid = Number(req.params.aid);
    const assessment = await assessmentService.findAssessmentWithAID(aid);
    if (!assessment || assessment.cid !== cid) {
      res.status(404).json({ error: "assessment not found" });
      return;
    }
    if (weight !== undefined)
      await assessmentService.updateWeight(assessment.aid, weight);
    if (mark !== undefined)
      await assessmentService.updateMark(assessment.aid, mark);
    res.status(200).json(await assessmentService.findAssessmentWithAID(aid));
  },
);

router.delete(
  "/:cid/assessments/:aid",
  validateParams(cidAidParamsSchema),
  async (req: Request, res: Response) => {
    const cid = Number(req.params.cid);
    if (!(await courseService.isValidCourse(cid))) {
      res.status(404).json({ error: "course not found" });
      return;
    }

    const aid = Number(req.params.aid);
    const assessment = await assessmentService.findAssessmentWithAID(aid);
    if (!assessment || assessment.cid !== cid) {
      res.status(404).json({ error: "assessment not found" });
      return;
    }
    await assessmentService.deleteAssessmentWithAID(aid);
    res.status(204).send();
  },
);

//grades
router.get(
  "/:cid/grade",
  validateParams(cidParamsSchema),
  async (req: Request, res: Response) => {
    const cid = Number(req.params.cid);
    if (!(await courseService.isValidCourse(cid))) {
      res.status(404).json({ error: "course not found" });
      return;
    }

    const assessments = await assessmentService.getAssessmentsWithCID(cid);
    const currentAverage = grades.currentAverage(assessments);
    const pointsEarned = grades.pointsEarned(assessments);
    res.status(200).json({ currentAverage, pointsEarned });
  },
);

router.get(
  "/:cid/grade/needed",
  validateParams(cidParamsSchema),
  validateQuery(gradeNeededQueryTargetSchema),
  async (req: Request, res: Response) => {
    const cid = Number(req.params.cid);
    if (!(await courseService.isValidCourse(cid))) {
      res.status(404).json({ error: "course not found" });
      return;
    }
    const target = Number(req.query.target);
    const assessments = await assessmentService.getAssessmentsWithCID(cid);
    const required = grades.requiredAverage(assessments, target);
    res.status(200).json({ required });
  },
);

export default router;
