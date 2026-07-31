import { NextFunction, Request, Response } from "express";
import { User } from "./users.model";
import { UserServices } from "./users.services";
import { AppError } from "../../middlewared/appError";
import { useAsyncHandler } from "../../utils/useAsync";
import { getStatusCode, StatusCodes } from "http-status-codes";
import { sendResponse } from "../../utils/sendResponse";
import { verifyToken } from "../../utils/token";
import { configEnviroment } from "../../../config/env";
import { JwtPayload } from "jsonwebtoken";
import { IJwtPayload } from "../auth/authInterface";


export const createUser = useAsyncHandler(async (req: Request, res: Response) => {
  const result = await UserServices?.CreateUser(req.body);

  sendResponse(res, {
    status: StatusCodes.CREATED,
    message: "User Created Successfully",
    data: result
  });
}
);

const varUpdateUser  = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const payload = req.body;
  const verifiedToken = req.user;

// const token = req.headers.authorization
// const verifiedToken = verifyToken(token as string, configEnviroment.SECRET) as JwtPayload

// const user = await UserServices.updateUser(userId, payload, verifiedToken);

   const result = await UserServices.UpdateUser(userId as string, payload, verifiedToken as IJwtPayload);
  
   sendResponse(res, {
    status: StatusCodes.OK,
    message: "User Updated Successfully",
    data: result
  });
}
export const updateUser = useAsyncHandler(varUpdateUser);

export const getAllUser = useAsyncHandler(async (req: Request, res: Response) => {
  const result = await UserServices?.GetAllUsers();

  sendResponse(res, {
    status: StatusCodes.OK,
    message: "All Users Fetched Successfully",
    data: result,
    meta: {
      total: result.length,
    }
  })

})