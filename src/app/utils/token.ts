import jwt, {JwtPayload, SignOptions, verify} from "jsonwebtoken";
import { configEnviroment } from "../../config/env";
import { User } from "../modules/users/users.model";
import { AppError } from "../middlewared/appError";
import { StatusCodes } from "http-status-codes";
import { IsActive } from "../modules/users/users.interface";


export const generateToken = (payload: JwtPayload, secret: string, expiresIn: string) => {
    const token=  jwt.sign(payload, secret, {expiresIn: expiresIn} as SignOptions);
    return token
}

export const verifyToken = (token: string, secret: string) => {
    const decoded = jwt.verify(token, secret) as JwtPayload;
    return decoded
}

export const newAccessTokenFromRefreshToken =async (rfToken:string)=>{
    const verifyRefreshToken = verify(rfToken, configEnviroment.REFRESH_SECRET) as JwtPayload
    
    const isUserExist = await User.findOne({email:verifyRefreshToken.email});

    if(!isUserExist) {
        throw new AppError( StatusCodes.BAD_REQUEST,"User Does Not Exist");
    }
    if(isUserExist.isActive === IsActive.BLOCKED || isUserExist.isActive === IsActive.INACTIVE) {
        throw new AppError( StatusCodes.BAD_REQUEST,`User Is ${isUserExist.isActive}`);
    }
    if(isUserExist.isDeleted) {
        throw new AppError( StatusCodes.BAD_REQUEST,"User is Deleted");
    }


    const jwtPayload = {
        email: isUserExist.email,
        id: isUserExist._id,
        role: isUserExist.role
    }

    const accessToken = generateToken(jwtPayload, configEnviroment.SECRET, configEnviroment.SECRET_EXPIRES);
    return accessToken;
}
