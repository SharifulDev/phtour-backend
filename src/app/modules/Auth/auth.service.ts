import { StatusCodes } from "http-status-codes";
import { AppError } from "../../middlewared/appError";
import { User } from "../users/users.model";
import bcrypt from "bcrypt";
import { IsActive, IUser, Role } from "../users/users.interface";
import jwt, { JwtPayload, verify } from "jsonwebtoken";
import { configEnviroment } from "../../../config/env";
import { generateToken, newAccessTokenFromRefreshToken } from "../../utils/token";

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

    const accessToken = generateToken(jwtPayload, configEnviroment.SECRET, configEnviroment.SECRET_EXPIRES);
    const refreshToken = generateToken(jwtPayload, configEnviroment.REFRESH_SECRET, configEnviroment.REFRESH_EXPIRES);

    return {
        accessToken,
        refreshToken,
        user:rest,
        
    }
}



const getNewAccessToken  =async(rfToken:string)=>{
  const newRefreshToken = await newAccessTokenFromRefreshToken(rfToken)

    return {
        accessToken:newRefreshToken,
   
    }
}

const resetPassword  =async(oldPassword:string, newPassword:string, decodedToken: JwtPayload)=>{
    const user = await User.findById(decodedToken.id);
    console.log(user)

    if (!user) {
        throw new AppError(StatusCodes.BAD_REQUEST, "User Not Found");
    }

    if (!user.password) {
        throw new AppError(StatusCodes.INTERNAL_SERVER_ERROR, "User password is not set");
    }
    const isMatched = await bcrypt.compare(oldPassword, user.password);

    if (!isMatched) {
        throw new AppError(StatusCodes.BAD_REQUEST, "Old password is incorrect");
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
  
    return true;
  }


 const googleLogin = async (user: any) => {
    if (!user) {
        throw new AppError(StatusCodes.BAD_REQUEST, "User Not Found");
    }

    const userObject = user.toObject();
    const { password: userPassword, ...rest } = userObject;

    const jwtPayload = {
        email: user.email,
        id: user._id,
        role: user.role
    }

    const accessToken = generateToken(jwtPayload, configEnviroment.SECRET, configEnviroment.SECRET_EXPIRES);
    const refreshToken = generateToken(jwtPayload, configEnviroment.REFRESH_SECRET, configEnviroment.REFRESH_EXPIRES);

    return {
        accessToken,
        refreshToken,
        user: rest,

    }
}



export  const authentication = {
    credentialLogin,getNewAccessToken,resetPassword,googleLogin
}