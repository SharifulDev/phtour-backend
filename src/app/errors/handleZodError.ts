import { ZodError } from "zod";
import { TGenericErrorResponse } from "../interfaces/error.types";

export const handleZodError = (
  err: ZodError
): TGenericErrorResponse => {
  const errorSources = err.issues.map((issue) => ({
    path: issue.path.slice(1).join("."),
    message: issue.message,
  }));

  return {
    statusCode: 400,
    message: "Validation Failed",
    errorSources,
  };
};