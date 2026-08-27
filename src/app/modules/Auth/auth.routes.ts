import { NextFunction, Request, Response, Router } from "express";
import { authController } from "./auth.controller";
import { checkAuth } from "../../utils/checkauth";
import { Role } from "../users/users.interface";
import passport from "passport";
import { configEnviroment } from "../../../config/env";


const router = Router();
router.post("/login", authController.loginUser);
router.post("/refresh-token", authController.getNewAccessToken);
router.post("/logout", authController.logout);
router.post("/reset-password", checkAuth(...Object.values(Role)), authController.resetPassowrd);
router.get("/google", (req: Request, res: Response, next: NextFunction) => {
    const redirect = req.query.redirect as string;
   passport.authenticate("google", {
      scope: ["profile", "email"],state:  redirect 
    })(req, res, next);
  });
  router.get("/google/callback", passport.authenticate("google", {failureRedirect: "/login" }), authController.googleCallback);
const useauthRoutes = router;
export default useauthRoutes;