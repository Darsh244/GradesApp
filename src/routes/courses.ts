import { Router, Request, Response } from "express";

interface Course {
  id: number;
  name: string;
}

let nextId = 1;
const courses: Course[] = [];
const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json(courses);
});

router.get("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const course = courses.find((c) => c.id === id);
  if (!course) {
    return res.status(404).json({ error: "course not found" });
  }
  res.json(course);
});

router.post("/", (req: Request, res: Response) => {
  const course = { id: nextId++, name: req.body.name };
  courses.push(course);
  res.status(201).json(course);
});

router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  console.log(id);
  const index = courses.findIndex((c) => c.id === id);
  console.log(index);
  if (index === -1) {
    return res.status(404).json({ error: "course not found" });
  }
  courses.splice(index, 1);
  res.status(200).send();
});

export default router;
