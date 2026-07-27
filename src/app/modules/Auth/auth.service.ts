import { StatusCodes } from "http-status-codes";
import { AppError } from "../../middlewared/appError";
import { User } from "../users/users.model";
import bcrypt from "bcrypt";
import { IUser, Role } from "../users/users.interface";
import jwt from "jsonwebtoken";
import { configEnviroment } from "../../../config/env";
import { _jwt } from "zod/v4/core";
import { generateToken } from "../../utils/token";

const credentialLogin  =async(payload:Pick<IUser, "email" | "password">)=>{
    const {email,password}= payload;
    const isUserExist = await User.findOne({email});

    if(!isUserExist) {
        throw new AppError( StatusCodes.BAD_REQUEST,"User Not Found");
    }

    const hashPassword = isUserExist.password;
    const isMatched = await bcrypt.compare(password as string, hashPassword as string);
    
    if(!isMatched) {
        throw new AppError(StatusCodes.BAD_REQUEST, "Invalid Credentials");
    }
    const userObject = isUserExist.toObject();
    const {password: userPassword, ...rest}=userObject

    const jwtPayload = {
        email: isUserExist.email,
        id: isUserExist._id,
        role: isUserExist.role
    }

    const accessToken = generateToken(jwtPayload, configEnviroment.SECRET, "1h");
    return {
        accessToken
    }
}




export  const authentication = {
    credentialLogin
}