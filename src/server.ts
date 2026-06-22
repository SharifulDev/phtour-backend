import app from "./app";
import mongoose from "mongoose";
import { Server } from "http";
import { envVars } from "./app/config/config";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(envVars.DB_URL);

    console.log("Connected to DB!!");

    server = app.listen(envVars.PORT, () => {
      console.log("Server is listening to port "+ envVars.PORT);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();

process.on("uncaughtException", (err) => {
  try {
    console.log("Uncaught Exception! Shutting down...");
    console.log(err.name, err.message);
    server.close(() => {
      process.exit(1);
    });
  } catch (error) {
    console.log(error);
  }

  process.exit(1);
});

process.on("unhandledRejection", () => {
    try {
      console.log("Unhandle Rejection! Shutting down...");
      server.close(() => {
        process.exit(1);
      });
    } catch (error) {
      console.log(error);
    }
  
    process.exit(1);
  });

  process.on("SIGTERM", () => {
    try {
      console.log("Unhandle Rejection! Shutting down...");
      server.close(() => {
        process.exit(1);
      });
    } catch (error) {
      console.log(error);
    }
  
    process.exit(1);
  });

  process.on("SIGINT", () => {
    try {
      console.log("Manual Shutting down...");
      server.close(() => {
        process.exit(1);
      });
    } catch (error) {
      console.log(error);
    }
  
    process.exit(1);
  });