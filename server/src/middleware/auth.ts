import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { findUserWithId } from "../services/userService";

export const validateJWT: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    res.status(401).json({ error: "Missing Authorization header" });
    return;
  }
  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) {
    res.status(401).json({ error: "Invalid Authorization header" });
    return;
  }
  jwt.verify(token, process.env["JWT_SECRET"]!, function (err, decoded) {
    if (
      err ||
      !decoded ||
      typeof decoded === "string" ||
      !Number.isInteger(decoded.userId) ||
      decoded.userId <= 0
    ) {
      res.status(401).json({ error: "unauthorized access" });
      return;
    }
    res.locals.userId = Number(decoded.userId);
    next();
  });
};

export const validateUser: RequestHandler = async (req, res, next) => {
  const user = await findUserWithId(res.locals.userId);
  if (!user) {
    res.status(401).json({ error: "unauthorized access" });
    return;
  }
  next();
};
