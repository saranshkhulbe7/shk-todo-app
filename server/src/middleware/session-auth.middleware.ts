import { createMiddleware } from "hono/factory";
import { HTTPException } from "hono/http-exception";

import { sessionService } from "../services";
import type { AppEnv } from "../types";
import { getSessionCookie } from "../utils/session-cookie";

export const requireSessionAuth = createMiddleware<AppEnv>(async (c, next) => {
  const sessionId = getSessionCookie(c);
  if (!sessionId) {
    throw new HTTPException(401, {
      message: "Authentication required",
    });
  }

  const userId = await sessionService.getUserId(sessionId);
  if (!userId) {
    throw new HTTPException(401, {
      message: "Invalid or expired session",
    });
  }

  c.set("userId", userId);
  await next();
});
