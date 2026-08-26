import type { CookieOptions } from "hono/utils/cookie";

export const sessionCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "None",
  path: "/",
};
