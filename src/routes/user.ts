import { Router, Request, Response } from "express";
import { userBodySchema } from "../schemas/authSchemas";
import { validateBody } from "../middleware/validate";
import * as userService from "../services/userService";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();

router.post(
  "/login",
  validateBody(userBodySchema),
  async (req: Request, res: Response) => {
    const user = await userService.findUserWithEmail(req.body.email);
    if (!user) {
      res.status(401).json({ error: "invalid email or password" });
      return;
    }
    const isPasswordValid = await bcrypt.compare(
      req.body.password,
      user.passwordHash,
    );
    if (!isPasswordValid) {
      res.status(401).json({ error: "invalid email or password" });
      return;
    }
    const token = jwt.sign({ userId: user.id }, process.env["JWT_SECRET"]!, {
      expiresIn: "1h",
    });
    res.status(200).json({ token });
  },
);

router.post(
  "/signup",
  validateBody(userBodySchema),
  async (req: Request, res: Response) => {
    const email = req.body.email;
    if (await userService.userExistsWithEmail(email)) {
      res.status(409).json({ error: "user with email already exists" });
      return;
    }
    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await userService.addUser(email, passwordHash);
    const token = jwt.sign({ userId: user.id }, process.env["JWT_SECRET"]!, {
      expiresIn: "1h",
    });
    res.status(201).json({ id: user.id, email: user.email, token });
  },
);

export default router;
