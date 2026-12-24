import { Router, Request, Response } from "express";
import * as assessmentService from "../services/assessmentService";

const router = Router();

router.post("/", (req: Request, res: Response) => {
  const assessment = assessmentService.addAssessment(
    req.body.id,
    req.body.number,
  );
  res.status(201).json(assessment);
});

router.post("/:id", (req: Request, res: Response) => {
  const { weight, mark } = req.body;
  const assessment = assessmentService.findAssessmentWithAID(
    Number(req.params.id),
  );
  if (!assessment) {
    return res.status(404).json({ error: "assessment not found" });
  }
  if (weight) assessmentService.updateWeight(assessment, Number(weight));
  if (mark) assessmentService.updateMark(assessment, Number(mark));
  res.status(200).json(assessment);
});

router.delete("/:id", (req: Request, res: Response) => {
  const deleted = assessmentService.deleteAssessmentWithAID(
    Number(req.params.id),
  );
  if (!deleted) {
    return res.status(404).json({ error: "assessment not found" });
  }
  res.status(204).send();
});

export default router;
