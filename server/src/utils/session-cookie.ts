import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import type { Context } from "hono";

import { sessionCookieOptions } from "./cookie-config";
import { cookieStrings } from "./cookie-strings";

export function setSessionCookie(
  c: Context,
  sessionId: string,
  maxAge: number,
) {
  setCookie(c, cookieStrings.sessionId, sessionId, {
    ...sessionCookieOptions,
    maxAge,
  });
}

export function getSessionCookie(c: Context): string | undefined {
  return getCookie(c, cookieStrings.sessionId);
}

export function clearSessionCookie(c: Context) {
  deleteCookie(c, cookieStrings.sessionId, sessionCookieOptions);
}
