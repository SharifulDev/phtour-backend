import { NextFunction, Request, Response } from "express";


import { StatusCodes } from "http-status-codes";
import { configEnviroment } from "../../config/env";
import { verifyToken } from "./token";
import { AppError } from "../middlewared/appError";

export const checkAuth = (...collection: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken = req.headers.authorization;

      if (!accessToken) {
        throw new AppError(
          StatusCodes.UNAUTHORIZED,
          "Access token is missing"
        );
      }

      const verify = verifyToken(
        accessToken,
        configEnviroment.SECRET
      );

      if (!collection.includes(verify.role)) {
        throw new AppError(
          StatusCodes.FORBIDDEN,
          "You are not authorized to access this resource"
        );
      }

      // ⭐ NEW LINE
      req.user = verify;

      next();
    } catch (error) {
      next(error);
    }
  };
};