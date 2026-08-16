import { NextFunction, Request, Response, Router } from "express";
import { authController } from "./auth.controller";
import { checkAuth } from "../../utils/checkauth";
import { object } from "zod";
import { Role } from "../users/users.interface";


const router = Router();
router.post("/login", authController.loginUser);
router.post("/refresh-token", authController.getNewAccessToken);
router.post("/logout", authController.logout);
router.post("/reset-password", checkAuth(...Object.values(Role)), authController.resetPassowrd);
router.get("google",)
const useauthRoutes = router;
export default useauthRoutes;