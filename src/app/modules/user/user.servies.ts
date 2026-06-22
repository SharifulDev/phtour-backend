import { StatusCodes } from "http-status-codes";
import { AppError } from "../../ErrorHelpers/AppError";
import {
  IAuthProvider,
  IUser,
} from "./user.interface";
import { User } from "./user.model";
import bcrypt from "bcrypt";

const createUser = async (
  payload: Partial<IUser>
) => {
  const { email, password, ...rest } = payload;

  if (!email) {
    throw new AppError(StatusCodes.BAD_REQUEST, "Email is required");
  }

  const isUserExist = await User.findOne({
    email,
  });

  if (isUserExist) {
    throw new AppError(
      StatusCodes.CONFLICT,
      "User already exists"
    );
  }

  const hashedPassword = await bcrypt.hash(password as string, 10);

  const authProvider: IAuthProvider = {
    provider: "credentials",
    providerId: email as string,
  };

  const user = await User.create({ email: email as string, password: hashedPassword, auths: [authProvider], ...rest });
  return user;
};

const getAllUser = async () => {
  const users = await User.find().select("-password");
  return users;
};

export const UserServices = {
  createUser,
  getAllUser,
};
