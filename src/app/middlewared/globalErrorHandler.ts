import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { configEnviroment } from "../../config/env";
import { handleDuplicateError } from "../errors/handleDuplicateError";
import { handleValidationError } from "../errors/handleValidationError";
import { handleZodError } from "../errors/handleZodError";
import { TGenericErrorResponse } from "../interfaces/error.types";
import { AppError } from "./appError";

export const globalErorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message = "Something went wrong";

  let simplifiedError: TGenericErrorResponse = {
    statusCode,
    message,
    errorSources: [],
  };

  // MongoDB Duplicate Error
  if (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    err.code === 11000
  ) {
    simplifiedError = handleDuplicateError(err);
  }

  // Mongoose Validation Error
  else if (
    typeof err === "object" &&
    err !== null &&
    "name" in err &&
    err.name === "ValidationError"
  ) {
    simplifiedError = handleValidationError(err);
  }

  // Zod Validation Error
  else if (err instanceof ZodError) {
    simplifiedError = handleZodError(err);
  }

  // Custom AppError
  else if (err instanceof AppError) {
    simplifiedError = {
      statusCode: err.statusCode,
      message: err.message,
      errorSources: [],
    };
  }

  // Native Error
  else if (err instanceof Error) {
    simplifiedError = {
      statusCode,
      message: err.message,
      errorSources: [],
    };
  }

  res.status(simplifiedError.statusCode).json({
    success: false,
    message: simplifiedError.message,
    errorSources: simplifiedError.errorSources,
    stack:
      configEnviroment.ENVIRONMENT === "development"
        ? err instanceof Error
          ? err.stack
          : null
        : null,
  });
};