import { StatusCodes } from "http-status-codes";
import { AppError } from "../../middlewared/appError";
import { IAuthProvider, IUser } from "./users.interface";
import { User } from "./users.model";
import bcrypt from "bcrypt";

const CreateUser  =async(payload:Pick<IUser, "name" | "email" | "password">)=>{
    const {email, password, ...rest}= payload;
    const isUserExist = await User.findOne({email});

    if(isUserExist) {
        throw new AppError( StatusCodes.BAD_REQUEST,"User already exists");
    }

    const authProvider:IAuthProvider =  {
        provider: "credential",
        providerId: email as string
    }
    const hashPassword = await bcrypt.hash(password as string,10) ;
    const isMatched = await bcrypt.compare(password as string, hashPassword);
    
     const user = await User.create({email,password:hashPassword, auths:[authProvider],...rest});
    return user
}


const UpdateUser = async(userId:string, payload:Partial<IUser>)=>{
    
        const user = await User.findByIdAndUpdate(userId, payload, {new:true});
        if(!user){
            throw new AppError(StatusCodes.NOT_FOUND,"User not found");
        }
        return user;
    }

const GetAllUsers = async()=>{
    const users = await User.find();
    return users;
}   


export  const UserServices = {
    CreateUser,
    GetAllUsers,
    UpdateUser
}