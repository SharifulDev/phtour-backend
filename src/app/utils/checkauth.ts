import { NextFunction, Request, Response } from "express";


import { StatusCodes } from "http-status-codes";
import { configEnviroment } from "../../config/env";
import { verifyToken } from "./token";
import { AppError } from "../middlewared/appError";
import { User } from "../modules/users/users.model";
import { IsActive } from "../modules/users/users.interface";

export const checkAuth =  (...collection: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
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

      const isUserExist = await User.findOne({email:verify.email});

    if(!isUserExist) {
        throw new AppError( StatusCodes.BAD_REQUEST,"User Does Not Exist");
    }
    if(isUserExist.isActive === IsActive.BLOCKED || isUserExist.isActive === IsActive.INACTIVE) {
        throw new AppError( StatusCodes.BAD_REQUEST,`User Is ${isUserExist.isActive}`);
    }
    if(isUserExist.isDeleted) {
        throw new AppError( StatusCodes.BAD_REQUEST,"User is Deleted");
    }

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