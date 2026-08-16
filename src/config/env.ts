import dotenv from "dotenv";

dotenv.config();


interface ConfigEnviroment {
  PORT: string;

  DB_URL: string;

  ENVIRONMENT: "development" | "production";


  // ==============================
  // JWT
  // ==============================

  
  SECRET: string;
  SECRET_EXPIRES: string;

  REFRESH_SECRET: string;
  REFRESH_EXPIRES: string;


  // ==============================
  // SUPER ADMIN
  // ==============================

  NAME: string;
  EMAIL: string;
  PASSWORD: string;


  // ==============================
  // SESSION
  // ==============================

  SESSION_SECRET: string;


  // ==============================
  // GOOGLE OAUTH
  // ==============================

  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  GOOGLE_CALLBACK_URL: string;


  // ==============================
  // FRONTEND
  // ==============================

  FRONTEND_URL: string;
}


function loadConfig(): ConfigEnviroment {

  const requiredKeys = [

    // Server
    "PORT",
    "DB_URL",
    "ENVIRONMENT",

    // JWT

    "SECRET",
    "SECRET_EXPIRES",
    "REFRESH_SECRET",
    "REFRESH_EXPIRES",

    // Super Admin
    "NAME",
    "EMAIL",
    "PASSWORD",

    // Session
    "SESSION_SECRET",

    // Google OAuth
    "GOOGLE_CLIENT_ID",
    "GOOGLE_CLIENT_SECRET",
    "GOOGLE_CALLBACK_URL",

    // Frontend
    "FRONTEND_URL",
  ];


  requiredKeys.forEach((key) => {

    if (!process.env[key]) {

      throw new Error(
        `Missing required environment variable: ${key}`
      );

    }

  });


  return {

    // ==============================
    // SERVER
    // ==============================

    PORT: process.env.PORT!,

    DB_URL: process.env.DB_URL!,

    ENVIRONMENT:
      process.env.ENVIRONMENT as
        | "development"
        | "production",


    // ==============================
    // JWT
    // ==============================

  

    SECRET: process.env.SECRET!,

    SECRET_EXPIRES:
      process.env.SECRET_EXPIRES!,

    REFRESH_SECRET:
      process.env.REFRESH_SECRET!,

    REFRESH_EXPIRES:
      process.env.REFRESH_EXPIRES!,


    // ==============================
    // SUPER ADMIN
    // ==============================

    NAME: process.env.NAME!,

    EMAIL: process.env.EMAIL!,

    PASSWORD: process.env.PASSWORD!,


    // ==============================
    // SESSION
    // ==============================

    SESSION_SECRET:
      process.env.SESSION_SECRET!,


    // ==============================
    // GOOGLE OAUTH
    // ==============================

    GOOGLE_CLIENT_ID:
      process.env.GOOGLE_CLIENT_ID!,

    GOOGLE_CLIENT_SECRET:
      process.env.GOOGLE_CLIENT_SECRET!,

    GOOGLE_CALLBACK_URL:
      process.env.GOOGLE_CALLBACK_URL!,


    // ==============================
    // FRONTEND
    // ==============================

    FRONTEND_URL:
      process.env.FRONTEND_URL!,
  };
}


export const configEnviroment = loadConfig();