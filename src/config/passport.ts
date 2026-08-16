import passport, { Profile } from "passport";
import { configEnviroment } from "./env";
import { Strategy as GoogleStrategy, VerifyCallback } from "passport-google-oauth20";
import { User } from "../app/modules/users/users.model";
import { Role } from "../app/modules/users/users.interface";

passport.use(
  new GoogleStrategy( 
    {
      clientID: configEnviroment.GOOGLE_CLIENT_ID,
      clientSecret: configEnviroment.GOOGLE_CLIENT_SECRET,
      callbackURL: configEnviroment.GOOGLE_CALLBACK_URL,
    },
    async (accessToken:string, refreshToken:string, profile:Profile, done:VerifyCallback) => {
        try{
           const email = profile.emails && Array.isArray(profile.emails) && profile.emails.length > 0 ? profile.emails[0]?.value : undefined;

           if(!email){
            return done(null, false, {Message:"No Email Found"})
           }

           let user = await User.findOne({email})
           if(!user){
            user = await User.create({
                email,
                name:profile.displayName,
                picture: profile.photos?.[0]?.value || '',
                role:Role.USER,
                isVerified:true,
                auths:[{
                    provider:"google",
                    id:profile.id
                }]
            })
           }
           return done(null, user)

        }catch (error){
            return done(error as Error, false)

        }

    }
  )
);