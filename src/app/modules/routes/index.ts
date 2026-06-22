import { UserRoutes } from "../user/user.Routes";
import { AuthRoutes } from "../Auth/auth.route";
import { Router } from "express";

 const modeuleRouter = [
    {
        path: '/user',
        route: UserRoutes
    },
    {
        path: '/auth',
        route: AuthRoutes
    }
]

export const router = Router();

modeuleRouter.forEach(route => {
    router.use(route.path, route.route)
})