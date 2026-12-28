import type { RequestHandler, Request, Response } from "express";
import { z } from "zod";

export const validateBody =
  (schema: z.ZodType): RequestHandler =>
  (req: Request, res: Response, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({ errors: result.error.issues });
      return;
    }
    req.body = result.data;
    next();
  };

export const validateParams =
  (schema: z.ZodType): RequestHandler =>
  (req: Request, res: Response, next) => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      res.status(400).json({ errors: result.error.issues });
      return;
    }
    next();
  };

export const validateQuery =
  (schema: z.ZodType): RequestHandler =>
  (req: Request, res: Response, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      res.status(400).json({ errors: result.error.issues });
      return;
    }
    next();
  };
