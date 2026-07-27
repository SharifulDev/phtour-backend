import { Router } from "express";
import userRoutes from "../users/user.routes";
import useauthRoutes from "../auth/auth.routes";

 const allroutes = [
    {path:'/user',route:userRoutes},
    {path:'/auth',route:useauthRoutes}
]

const routing = Router()

allroutes.forEach((router) => {
    routing.use(router.path, router.route);
})

export default routing;