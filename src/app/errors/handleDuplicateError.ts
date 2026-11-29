import { TGenericErrorResponse } from "../interfaces/error.types";

export const handleDuplicateError = (
  err: unknown
): TGenericErrorResponse => {
  const matchedValue = (err as Error).message
    .match(/"[^"]*"/)?.[0]
    ?.slice(1, -1);

  return {
    statusCode: 409,
    message: `${matchedValue} Duplicate value entered`,
    errorSources: [],
  };
};