import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";

import { AppError } from "../ErrorHelpers/AppError";
import { Role } from "../modules/user/user.interface";
import { envVars } from "../config/config";

export const checkAuth =
  (...authRoles: Role[]) =>
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const accessToken = req.headers.authorization;

      if (!accessToken) {
        throw new AppError(
          StatusCodes.UNAUTHORIZED,
          "Authorization token is missing"
        );
      }

      const verifiedToken = jwt.verify(
        accessToken,
        envVars.TOKEN_SECRET
      ) as {
        userId: string;
        email: string;
        role: Role;
      };

  

      if (
        authRoles.length > 0 &&
        !authRoles.includes(verifiedToken.role)
      ) {
        throw new AppError(
          StatusCodes.FORBIDDEN,
          "You are not permitted to view this route!!!"
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };