import jwt from "jsonwebtoken";
import { ENV_VARS } from "../config/envVars.js";
export const generateTokenAndSetCookie = (userId, res) => {
  const token = jwt.sign({ userId }, ENV_VARS.JWT_SECRET, {
    expiresIn: "15d", // shorter syntax works
  });

  res.cookie("jwt", token, {
    maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days
    httpOnly: true,                   // cannot be accessed by JS (XSS protection)
    sameSite: "strict",               // CSRF protection
    secure: ENV_VARS.NODE_ENV === "development", // only https in production
  });

  return token;
}