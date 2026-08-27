import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import session from "express-session"; // Correctly import session as expressSession
import passport from "passport";

import { configEnviroment } from "./config/env";
import { globalErorHandler } from "./app/middlewared/globalErrorHandler";
import { notFound } from "./app/middlewared/notfound";
import routing from "./app/modules/ModuleRoutes/module.routes";

// IMPORTANT:
// This import executes passport.use(new GoogleStrategy(...))
import "./config/passport";

const app = express();

// ===============================
// BASIC MIDDLEWARE
// ===============================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use(cookieParser());

// ===============================
// SESSION
// ===============================

app.use(
  session({
    secret: configEnviroment.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

// ===============================
// PASSPORT
// ===============================

app.use(passport.initialize());

app.use(passport.session());

// ===============================
// ROUTES
// ===============================

app.use("/api/v1/", routing);

// ===============================
// ROOT
// ===============================

app.get("/", (req: express.Request, res: express.Response) => {
  res.send("Tour Management API 🚀");
});

// ===============================
// ERROR HANDLERS
// ===============================

app.use(globalErorHandler);

app.use(notFound);

export default app;