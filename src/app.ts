import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import userRoutes from "./app/modules/users/user.routes";
import { configEnviroment } from "./config/env";
import { globalErorHandler } from "./app/middlewared/globalErrorHandler";
import { notFound } from "./app/middlewared/notfound";
import routing from "./app/modules/ModuleRoutes/module.routes";
import cookieParser from "cookie-parser";


const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors());
app.use("/api/v1/", routing);

app.get("/", (req, res) => {
  res.send("Tour Management API 🚀");
});

app.use(globalErorHandler)
app.use(notFound)
export default app;