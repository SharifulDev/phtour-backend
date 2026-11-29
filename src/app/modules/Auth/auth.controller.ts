import { NextFunction, Request, Response } from "express";
import { getStatusCode, StatusCodes } from "http-status-codes";
import { sendResponse } from "../../utils/sendResponse";
import { authentication } from "./auth.service";
import { useAsyncHandler } from "../../utils/useAsync";
import { setAuthToken } from "../../utils/setuAuthToken";
import { JwtPayload } from "jsonwebtoken";
import { AppError } from "../../middlewared/appError";
import { generateToken } from "../../utils/token";
import { configEnviroment } from "../../../config/env";
import passport from "passport";


export const loginUser = useAsyncHandler(async (req: Request, res: Response, next:NextFunction) => {
  passport.authenticate("local",  async (err:any, user:any, info:any) => {

  
  })(req,res,next)


  // const tokenInfo = await authentication.credentialLogin(req.body);

  // setAuthToken(res, tokenInfo)

  // sendResponse(res, {
  //   status: StatusCodes.OK,
  //   message: "User Logged Successfully",
  //   data: tokenInfo
  // });
});

export const getNewAccessToken = useAsyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken
  const tokenInfo = await authentication.getNewAccessToken(refreshToken as string);

  setAuthToken(res, tokenInfo)
  sendResponse(res, {
    status: StatusCodes.OK,
    message: "User Logged Successfully",
    data: tokenInfo
  });
}
);

export const logout = useAsyncHandler(async (req: Request, res: Response) => {
  res.clearCookie("refreshToken");
  res.clearCookie("accessToken");

  sendResponse(res, {
    status: StatusCodes.OK,
    message: "User Logged Out Successfully",
    data: null
  });
}
);

export const resetPassowrd = useAsyncHandler(async (req: Request, res: Response) => {
const decodedToken = req.user;
const oldPassword = req.body.oldPassword; // Assuming old password is sent in the request body
const newPassword = req.body.newPassword;

await authentication.resetPassword(oldPassword, newPassword, decodedToken as JwtPayload);

sendResponse(res, {
  status: StatusCodes.OK,
  message: "Password reset successfully",
  data: null
});
});

 export const googleCallback = useAsyncHandler(
  async (req: Request, res: Response) => {
    let redirectTo = req.query.state ? req.query.state as string:"";
    if (redirectTo.startsWith("/") ) {
      redirectTo= redirectTo.slice(1);
    }

    const user = req.user;

    if (!user) {
      throw new AppError(StatusCodes.NOT_FOUND, "User not Found");
    }

    const tokenInfo = await authentication.googleLogin(user);

    setAuthToken(res, tokenInfo);
    res.redirect(`${configEnviroment.FRONTEND_URL}/${redirectTo}`);
  }
);
export const authController = {
    loginUser,
    getNewAccessToken,
    logout,
    resetPassowrd,
    googleCallback
}
