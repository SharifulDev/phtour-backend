import { Response } from "express";
export interface AuthToken{
    accessToken?:string;
    refreshToken?:string;
   
}
export const setAuthToken = (res:Response, authToken:AuthToken )=>{
   
    if(authToken.refreshToken){
        res.cookie("refreshToken", authToken.refreshToken, {
            httpOnly: true,
            secure: false
          });
    }

    if(authToken.accessToken){
        res.cookie("accessToken", authToken.accessToken, {
            httpOnly: true,
            secure: false
          });
    }
   
}