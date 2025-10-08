import 'dotenv/config';

export const env = {
  REDIS_URL: process.env.REDIS_URL || "",

  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET || "",
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET || "",

  FRONTEND_URL: process.env.FRONTEND_URL || "",
  NODE_ENV: process.env.NODE_ENV || "",

  EMAIL_ID: process.env.EMAIL_ID || "",
  EMAIL_PASS: process.env.EMAIL_PASS || "",
  EMAIL_HOST: process.env.EMAIL_HOST || "",

} as const

export type token_types = "accessToken" | "verifyToken" | "refreshToken"
export const tokenEnums = {
  verifyToken: "verifyToken",
  accessToken: "accessToken",
  refreshToken: "refreshToken",
} as const

export const tokenValidity = {
  verifyToken: 60 * 15, // 15 min
  accessToken: 60 * 30, // 30 min
  refreshToken: 60 * 60 * 24 * 7, // 7 days
} as const
