import z, { success, ZodSchema } from "zod";
import { linkBodySchema } from "../modules/link/link.schema";
import { NextFunction, Request, Response } from "express";
import { error } from "node:console";

type RequestProperty = "body" | "query" | "params";

function validateSchema(schema: ZodSchema, property: RequestProperty = "body") {
  return (req: Request, res: Response, next: NextFunction) => {
    const validatedResult = schema.safeParse(req[property]);

    if (!validatedResult.success) {
      return res.status(400).json({
        success: false,
        message: "Validation Failed",
        errors: validatedResult.error.issues,
      });
    }

    if (property === "body") {
      req.body = validatedResult.data;
    }
    next();
  };
}
