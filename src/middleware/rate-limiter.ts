import { NextFunction, Request, Response } from "express";
import { createLimit } from "../lib/rate-limit";

export function rateLimiter(limit: number) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userIp = req.ip;

    const key = `user:${userIp}`;

    const allowed = await createLimit(key, limit);

    if (!allowed) {
      return res.status(429).json({
        sucess:false,
        message: "Too many requests, Please try again!",
      });
    }
    next();
  };
}
