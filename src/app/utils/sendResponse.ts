import { Response } from "express";

type TResponse <T> = {
  status: number;
  message: string;
  data: T;
  meta?: unknown;
};

export const sendResponse = <T>(res: Response, payload: TResponse<T>) => {
  const { status, message, data, meta } = payload;

  return res.status(status).json({
    success: true,
    message,
    meta,
    data,
  });
};