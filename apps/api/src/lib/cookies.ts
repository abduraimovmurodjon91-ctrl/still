import { CookieOptions, Response } from "express";
import { env } from "../config/env.js";

export const ACCESS_COOKIE = "access_token";
export const REFRESH_COOKIE = "refresh_token";

export const ACCESS_TTL_MS = 15 * 60 * 1000;
export const REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const ACCESS_PATH = "/";
const REFRESH_PATH = "/api/auth";

const baseOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
};

type AuthTokens = { accessToken: string; refreshToken: string };

export function setAuthCookies(res: Response, token: AuthTokens) {
  res.cookie(ACCESS_COOKIE, token.accessToken, {
    ...baseOptions,
    path: ACCESS_PATH,
    maxAge: ACCESS_TTL_MS,
  });
  res.cookie(REFRESH_COOKIE, token.refreshToken, {
    ...baseOptions,
    path: REFRESH_PATH,
    maxAge: REFRESH_TTL_MS,
  });
}

export function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, { ...baseOptions, path: ACCESS_PATH });
  res.clearCookie(REFRESH_COOKIE, { ...baseOptions, path: REFRESH_PATH });
}
