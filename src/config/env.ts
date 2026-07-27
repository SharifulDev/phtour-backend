import dotenv from "dotenv";
import { number } from "zod";
dotenv.config();

interface ConfigEnviroment {
  PORT: string;
  DB_URL: string;
  ENVIRONMENT: "development" | "production";
  SECRET: string;
  NAME: string;
  EMAIL: string;
  PASSWORD: string;
}

function loadConfig(): ConfigEnviroment {
  const requiredKeys = ["PORT", "DB_URL", "ENVIRONMENT", "SECRET","NAME","EMAIL","PASSWORD"];

  requiredKeys.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  });

  return {
    PORT: process.env.PORT!,
    DB_URL: process.env.DB_URL!,
    ENVIRONMENT: process.env.ENVIRONMENT as "development" | "production",
    SECRET: process.env.SECRET!,
    NAME: process.env.NAME!,
    EMAIL: process.env.EMAIL!,
    PASSWORD: process.env.PASSWORD!,
  };
}

export const configEnviroment = loadConfig();