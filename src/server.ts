import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { configEnviroment } from "./config/env";
import { seedSuperAdmin } from "./app/utils/seedSuperAdmin";

let server: Server;

// ======================================================
// Handle Uncaught Exceptions (Synchronous Errors)
// ======================================================
process.on("uncaughtException", (err) => {
  console.error("💥 Uncaught Exception! Shutting down...");

  console.error("Name:", err.name);
  console.error("Message:", err.message);
  console.error(err.stack);

  process.exit(1);
});

// ======================================================
// Start Server
// ======================================================
const startServer = async () => {
  try {
    // Connect Database
    await mongoose.connect(
      configEnviroment.DB_URL,
    );

    console.log("✅ MongoDB Connected");

    // Start Express Server
    server = app.listen(configEnviroment.PORT, () => {
      console.log(`🚀 Server is running on port ${configEnviroment.PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server");
    console.error(err);

    process.exit(1);
  }
};

(async()=>{
 await startServer();
 await seedSuperAdmin()
})()



// ======================================================
// Handle Unhandled Promise Rejections (Async Errors)
// ======================================================
process.on("unhandledRejection", (reason) => {
  console.error("💥 Unhandled Rejection! Shutting down...");

  console.error(reason);

  if (server) {
    server.close(async () => {
      try {
        await mongoose.connection.close();
        console.log("📦 MongoDB connection closed.");
      } finally {
        process.exit(1);
      }
    });
  } else {
    process.exit(1);
  }
});

// ======================================================
// Graceful Shutdown (SIGTERM)
// e.g. Docker, Railway, Render, Kubernetes
// ======================================================
process.on("SIGTERM", () => {
  console.log("👋 SIGTERM received.");

  if (server) {
    server.close(async () => {
      console.log("🛑 HTTP Server closed.");

      try {
        await mongoose.connection.close();
        console.log("📦 MongoDB connection closed.");
      } finally {
        process.exit(0);
      }
    });
  } else {
    process.exit(0);
  }
});

// ======================================================
// Graceful Shutdown (Ctrl + C)
// ======================================================
process.on("SIGINT", () => {
  console.log("👋 SIGINT received.");

  if (server) {
    server.close(async () => {
      console.log("🛑 HTTP Server closed.");

      try {
        await mongoose.connection.close();
        console.log("📦 MongoDB connection closed.");
      } finally {
        process.exit(0);
      }
    });
  } else {
    process.exit(0);
  }
});

