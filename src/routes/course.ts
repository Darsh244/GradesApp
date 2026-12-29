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
} from "../middleware/validate";
import { validateJWT, validateUser } from "../middleware/auth";
import { validateCourse } from "../middleware/course";
import * as courseService from "../services/courseService";
import * as assessmentService from "../services/assessmentService";
import * as grades from "../lib/grades";

const router = Router();

router.get(
  "/",
  validateJWT,
  validateUser,
  async (req: Request, res: Response) => {
    const uid = res.locals.userId;
    res.status(200).json(await courseService.getCourses(uid));
  },
);

router.post(
  "/",
  validateJWT,
  validateUser,
  validateBody(createCourseBodySchema),
  async (req: Request, res: Response) => {
    const uid = res.locals.userId;
    const course = await courseService.addCourse(req.body.name, uid);
    res.status(201).json(course);
  },
);

router.get(
  "/:cid",
  validateJWT,
  validateUser,
  validateParams(cidParamsSchema),
  validateCourse,
  async (req: Request, res: Response) => {
    const course = await courseService.findCourse(
      res.locals.courseId,
      res.locals.userId,
    );
    res.status(200).json(course);
  },
);

router.delete(
  "/:cid",
  validateJWT,
  validateUser,
  validateParams(cidParamsSchema),
  validateCourse,
  async (req: Request, res: Response) => {
    const uid = res.locals.userId;
    const cid = res.locals.courseId;
    await courseService.deleteCourse(cid, uid);
    res.status(204).send();
  },
);

// assessments
router.get(
  "/:cid/assessments",
  validateJWT,
  validateUser,
  validateParams(cidParamsSchema),
  validateCourse,
  async (req: Request, res: Response) => {
    const cid = res.locals.courseId;
    const assessments = await assessmentService.getAssessmentsWithCID(cid);
    res.status(200).json(assessments);
  },
);

router.post(
  "/:cid/assessments",
  validateJWT,
  validateUser,
  validateParams(cidParamsSchema),
  validateCourse,
  validateBody(createAssessmentBodySchema),
  async (req: Request, res: Response) => {
    const cid = res.locals.courseId;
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
  validateJWT,
  validateUser,
  validateParams(cidAidParamsSchema),
  validateCourse,
  validateBody(patchAssessmentBodySchema),
  async (req: Request, res: Response) => {
    const cid = res.locals.courseId;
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
  validateJWT,
  validateUser,
  validateParams(cidAidParamsSchema),
  validateCourse,
  async (req: Request, res: Response) => {
    const cid = res.locals.courseId;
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
  validateJWT,
  validateUser,
  validateParams(cidParamsSchema),
  validateCourse,
  async (req: Request, res: Response) => {
    const cid = res.locals.courseId;

    const assessments = await assessmentService.getAssessmentsWithCID(cid);
    const currentAverage = grades.currentAverage(assessments);
    const pointsEarned = grades.pointsEarned(assessments);
    res.status(200).json({ currentAverage, pointsEarned });
  },
);

router.get(
  "/:cid/grade/needed",
  validateJWT,
  validateUser,
  validateParams(cidParamsSchema),
  validateCourse,
  validateQuery(gradeNeededQueryTargetSchema),
  async (req: Request, res: Response) => {
    const cid = res.locals.courseId;
    const target = Number(req.query.target);
    const assessments = await assessmentService.getAssessmentsWithCID(cid);
    const required = grades.requiredAverage(assessments, target);
    res.status(200).json({ required });
  },
);

export default router;
