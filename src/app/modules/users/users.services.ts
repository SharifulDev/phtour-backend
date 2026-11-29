import { StatusCodes } from "http-status-codes";
import { AppError } from "../../middlewared/appError";
import { IAuthProvider, IUser, Role } from "./users.interface";
import { User } from "./users.model";
import bcrypt from "bcrypt";
import { IJwtPayload } from "../auth/authInterface";

const CreateUser  =async(payload:Pick<IUser, "name" | "email" | "password">)=>{
    const {email, password, ...rest}= payload;
    const isUserExist = await User.findOne({email});

    // if(isUserExist) {
    //     throw new AppError( StatusCodes.BAD_REQUEST,"User already exists");
    // }

    const authProvider:IAuthProvider =  {
        provider: "credential",
        providerId: email as string
    }
    const hashPassword = await bcrypt.hash(password as string,10) ;
    const isMatched = await bcrypt.compare(password as string, hashPassword);
    
     const user = await User.create({email,password:hashPassword, auths:[authProvider],...rest});
    return user
}


const UpdateUser = async (
     userId: string,
     payload: Partial<IUser>,
    loggedUser: IJwtPayload, 
    
  ) => {
    // 1. Find target user
    const targetUser = await User.findById(userId);
 
  
    if (!targetUser) {
      throw new AppError(
        StatusCodes.NOT_FOUND,
        "User not found"
      );
    }
  
    // 2. USER can update only himself
    if (
      loggedUser.role === Role.USER &&
      loggedUser.id !== targetUser.id.toString()
    ) {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        "You can update only your own profile."
      );
    }
  
    // 3. ADMIN cannot update SUPER_ADMIN
    if (
      loggedUser.role === Role.ADMIN &&
      targetUser.role === Role.SUPER_ADMIN
    ) {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        "You cannot update a Super Admin."
      );
    }
  
    // 4. ADMIN cannot promote anyone to SUPER_ADMIN
    if (
      loggedUser.role === Role.ADMIN &&
      payload.role === Role.SUPER_ADMIN
    ) {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        "Admin cannot assign Super Admin role."
      );
    }
  
    // 5. USER cannot change any role
    if (
      loggedUser.role === Role.USER &&
      payload.role
    ) {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        "You cannot change roles."
      );
    }
  
    // 6. SUPER_ADMIN cannot downgrade himself
    console.log(payload)
    if (
      loggedUser.id === targetUser.id.toString() &&
      loggedUser.role === Role.SUPER_ADMIN &&
      payload.role &&
      payload.role !== Role.SUPER_ADMIN
    ) {
      throw new AppError(
        StatusCodes.FORBIDDEN,
        "Super Admin cannot change own role."
      );
    }
  
    // 7. Update
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      payload,
      {
        new: true,
        runValidators: true,
      }
    );
  
    return updatedUser;
  };

const GetAllUsers = async()=>{
    const users = await User.find();
    return users;
}   


export  const UserServices = {
    CreateUser,
    GetAllUsers,
    UpdateUser
}