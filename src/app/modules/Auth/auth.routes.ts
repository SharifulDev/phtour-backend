import { NextFunction, Request, Response, Router } from "express";
import { authController } from "./auth.controller";


const router = Router();
router.post("/login", authController.loginUser);
const useauthRoutes = router;
export default useauthRoutes;