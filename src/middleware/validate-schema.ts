import { NextFunction, Request, Response } from "express";
import z from "zod";

type RequestProperty = "body" | "query" | "params";

export function validateSchema(schema: z.ZodType, property: RequestProperty = "body") {
  return (req: Request, res: Response, next: NextFunction) => {
    const validatedResult = schema.safeParse(req[property]);

    console.log(!validatedResult.success)
    if (!validatedResult.success) {
      return res.status(400).json({
        success: false,
        message: "Validation Failed",
        errors: validatedResult.error.issues.map(error=>error.message),
      });
    }

    if (property === "body") {
      req.body = validatedResult.data;
    }
    next();
  };
}
