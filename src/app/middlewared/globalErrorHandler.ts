import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { configEnviroment } from "../../config/env";
import { AppError } from "./appError";

export const globalErorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {

  let statusCode = 500;
  let message = "Something went wrong";
  let errorSources: { path: string; message: string }[] = [];

  // Zod Error
  if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation Failed";

    errorSources = err.issues.map((issue) => ({
        path: issue.path.slice(1).join("."),
      message: issue.message,
    }));
  }

  // Custom Error
  else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // Native Error
  else if (err instanceof Error) {
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorSources,
    stack:
      configEnviroment.ENVIRONMENT === "development"
        ? err instanceof Error
          ? err.stack
          : null
        : null,
  });
};