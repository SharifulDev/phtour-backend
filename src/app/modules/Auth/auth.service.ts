import bcrypt from "bcrypt";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";
import { AppError } from "../../ErrorHelpers/AppError";
import { IUser } from "../user/user.interface";
import { User } from "../user/user.model";
import { envVars } from "../../config/config";

const credentialsLogin = async (
  payload: Partial<IUser>
  ) => {
  const { email, password } = payload;

  if (!email) {
    throw new AppError(StatusCodes.BAD_REQUEST, "Email is required");
  }

  const isUserExist = await User.findOne({
    email: email,
  });

  if (!isUserExist) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "Email does not exist"
    );
  }

  const isPasswordMatched =
    await bcrypt.compare(
      password as string,
      isUserExist.password as string
    );

  if (!isPasswordMatched) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "Incorrect Password"
    );
  }

  const jwtPayload = {
    userId: isUserExist._id,
    email: isUserExist.email,
    role: isUserExist.role,
  };
  
  const accessToken = jwt.sign(jwtPayload, envVars.TOKEN_SECRET, 
    {expiresIn: envVars.JWT_EXPIRES_IN}

  );
  
  return {
    accessToken,
  };
};

export const AuthServices = {
  credentialsLogin,
};