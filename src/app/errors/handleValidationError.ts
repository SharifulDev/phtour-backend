import { TGenericErrorResponse } from "../interfaces/error.types";

type TMongooseValidationError = {
  errors: Record<
    string,
    {
      path: string;
      message: string;
    }
  >;
};

export const handleValidationError = (
  err: unknown
): TGenericErrorResponse => {
  const mongooseError = err as TMongooseValidationError;

  const errorSources = Object.values(mongooseError.errors).map((error) => ({
    path: error.path,
    message: error.message,
  }));

  return {
    statusCode: 400,
    message: "Validation Failed",
    errorSources,
  };
};