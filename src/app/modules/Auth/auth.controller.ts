import { NextFunction, Request, Response } from "express";
import { getStatusCode, StatusCodes } from "http-status-codes";
import { sendResponse } from "../../utils/sendResponse";
import { authentication } from "./auth.service";
import { useAsyncHandler } from "../../utils/useAsync";




export const loginUser = useAsyncHandler(async (req: Request, res: Response) => {
  const result = await authentication.credentialLogin(req.body);

  sendResponse(res, {
    status: StatusCodes.OK,
    message: "User Logged Successfully",
    data: result
  });
}
);

export const authController = {
    loginUser
}
