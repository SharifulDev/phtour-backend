import { NextFunction, Request, Response, Router } from "express";
import { createUser, getAllUser, updateUser } from "./users.controller";
import { createUserValidationSchema, updateUserValidationSchema } from "./user.validation";
import validateRequest from "../../middlewared/validateRequest";
import { configEnviroment } from "../../../config/env";
import jwt, { JwtPayload } from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { Role } from "./users.interface";
import { AppError } from "../../middlewared/appError";
import { verifyToken } from "../../utils/token";
import { checkAuth } from "../../utils/checkauth";
import { UserServices } from "./users.services";



const router = Router();
router.post("/register",validateRequest(createUserValidationSchema), createUser)

router.get("/all",checkAuth(Role.ADMIN, Role.SUPER_ADMIN), getAllUser)
router.patch("/:id", validateRequest(updateUserValidationSchema),checkAuth(...Object.values(Role)),updateUser)
const userRoutes = router;
export default userRoutes;