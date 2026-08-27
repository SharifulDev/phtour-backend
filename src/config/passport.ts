import passport, { Profile } from "passport";
import { configEnviroment } from "./env";
import { Strategy as GoogleStrategy, VerifyCallback } from "passport-google-oauth20";
import { User } from "../app/modules/users/users.model";
import { Role } from "../app/modules/users/users.interface";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from 'bcrypt';

passport.use(new LocalStrategy({
    usernameField: 'email', 
    passwordField: 'password',
    passReqToCallback: true

  }, async (req: any, email: string, password: string, done) => {
    try {
      const user = await User.findOne({ email });
      if (!user) {
        return done(null, false, { message: 'Incorrect email.' });
      }

      const googleAuthenTicated = user.auths.some(auth => auth.provider === 'google');
      if (googleAuthenTicated) {
        return done(null, false, { message: 'User is registered with Google. Please log in with Google.' });
      }
    
    
      // Verify the password
      if (!user.password) {
        return done(null, false, { message: 'Password not found.' });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return done(null, false, { message: 'Incorrect password.' });
      }
      return done(null, user);
    } catch (error) {
      return done(error);
    }
  })
);

passport.use(new GoogleStrategy({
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
                    providerId:profile.id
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

passport.serializeUser((user: any, done: any) => {
  done(null, user._id);
});

passport.deserializeUser(async (id: string, done: any) => {
  try {
    const user = await User.findById(id);

    done(null, user);
  } catch (error) {
    console.log(error);
    done(error);
  }
});