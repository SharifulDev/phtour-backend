import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { UserServices } from "./user.servies";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";

const createUserFn = async (
  req: Request,
  res: Response
) => {
  const user =
    await UserServices.createUser(req.body);

  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: "User Created Successfully",
    data: user,
  });
};

const getAllUserFn = async (
  req: Request,
  res: Response
) => {
  const users =
    await UserServices.getAllUser();

  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Users Retrieved Successfully",
    meta: {
      total: users.length,
    },
    data: users,
  });
};

const createUser =
  catchAsync(createUserFn);

const getAllUser =
  catchAsync(getAllUserFn);

export const UserControllers = {
  createUser,
  getAllUser,
};