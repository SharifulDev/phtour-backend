import { Router, Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { validateRequest } from "../../middlewares/validateRequest";
import { UserControllers } from "./user.controller";
import { createUserZodSchema } from "./user.validation";
import { Role } from "./user.interface";
import { AppError } from "../../ErrorHelpers/AppError";
import { checkAuth } from "../../middlewares/checkAuth";


const router = Router();

router.post(
  "/register",
  validateRequest(createUserZodSchema),
  UserControllers.createUser
);

router.get(
  "/all-users",
  checkAuth(Role.ADMIN),
  UserControllers.getAllUser
);

export const UserRoutes = router;