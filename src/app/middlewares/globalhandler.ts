import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ZodError } from "zod";

import { envVars } from "../config/config";
import { AppError } from "../ErrorHelpers/AppError";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  let message = "Something went wrong";
  let errorDetails = null;

  // Custom App Error
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // Zod Validation Error
  else if (err instanceof ZodError) {
    statusCode = StatusCodes.BAD_REQUEST;
    message = "Validation Error";
    errorDetails = err.issues;
  }

  // Unknown Error
  else if (err instanceof Error) {
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorName: err.name,
    errors: errorDetails,
    stack:
  envVars.NODE_ENV === "development"
    ? err?.stack
        ?.split("\n")
        .filter((line: string) => !line.includes("node_modules"))
        .map((line: string) => line.trim())
    : undefined,
  });
};