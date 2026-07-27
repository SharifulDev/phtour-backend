import { NextFunction, Request, Response, Router } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { configEnviroment } from "../../config/env";
import { verifyToken } from "./token";
import { AppError } from "../middlewared/appError";


export const checkAuth = (...collection: string []) => {
    return (req: Request, res: Response, next: NextFunction)=>{
         try {
          const accessToken = req.headers.authorization
          const verify = verifyToken(accessToken as string, configEnviroment.SECRET)
      
          if (!collection.includes(verify.role)) {
             throw new AppError(
               StatusCodes.FORBIDDEN,
               "You are not authorized to access this resource"
             );
         }
          next()
         } catch (error) {
          next(error)
         }
  
  }
 }