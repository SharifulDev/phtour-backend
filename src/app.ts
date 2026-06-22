import express, { Application, NextFunction, Request, Response } from "express";
import cors from "cors";
import {  router } from "./app/modules/routes";
import { globalErrorHandler } from "./app/middlewares/globalhandler";
import NotFound from "./app/middlewares/NotFound";

const app: Application = express();

// Parsers
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/v1", router);

// Test Route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Tour Management System Backend",
  });
});

app.use(globalErrorHandler);
app.use(NotFound);

export default app;