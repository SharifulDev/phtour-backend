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
  SECRET_EXPIRES: string;
  REFRESH_SECRET: string;
  REFRESH_EXPIRES: string;


}

function loadConfig(): ConfigEnviroment {
  const requiredKeys = ["PORT", "DB_URL", "ENVIRONMENT", "SECRET","NAME","EMAIL","PASSWORD","SECRET_EXPIRES","REFRESH_SECRET","REFRESH_EXPIRES"];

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
    SECRET_EXPIRES: process.env.SECRET_EXPIRES!,
    REFRESH_SECRET: process.env.REFRESH_SECRET!,
    REFRESH_EXPIRES: process.env.REFRESH_EXPIRES!,

  };
}

export const configEnviroment = loadConfig();