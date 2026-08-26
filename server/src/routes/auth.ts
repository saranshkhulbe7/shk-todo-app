import { Hono } from "hono";

import { ApiResponse } from "../handlers/api-response";
import { requireSessionAuth } from "../middleware/session-auth.middleware";
import { authService, sessionService } from "../services";
import type { AppEnv } from "../types";
import {
  clearSessionCookie,
  getSessionCookie,
  setSessionCookie,
} from "../utils/session-cookie";
import { loginSchema, signupSchema } from "../validators/auth";
import { zJsonValidator } from "../validators/zValidators";

export const authRouter = new Hono<AppEnv>();

authRouter.post("/signup", zJsonValidator(signupSchema), async (c) => {
  const { email, password } = await c.req.json();
  const { user, sessionId } = await authService.signup({ email, password });
  setSessionCookie(c, sessionId, sessionService.getSessionTTL());
  return c.json(new ApiResponse(201, user, "Signup successful"), 201);
});

authRouter.post("/login", zJsonValidator(loginSchema), async (c) => {
  const { email, password } = await c.req.json();
  const { user, sessionId } = await authService.login({ email, password });
  setSessionCookie(c, sessionId, sessionService.getSessionTTL());
  return c.json(new ApiResponse(200, user, "Login successful"), 200);
});

authRouter.post("/logout", async (c) => {
  const sessionId = getSessionCookie(c);
  if (sessionId) {
    await sessionService.deleteSession(sessionId);
  }
  clearSessionCookie(c);
  return c.json(new ApiResponse(200, null, "Logout successful"), 200);
});

authRouter.get("/me", requireSessionAuth, async (c) => {
  const user = await authService.getUserById(c.get("userId"));

  return c.json(new ApiResponse(200, user, "User fetched"), 200);
});
