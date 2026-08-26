import { Hono } from "hono";
import { cors } from "hono/cors";
import { routes } from "./routes";
import { errorHandler, notFound } from "./handlers/error-handlers";
import type { AppEnv } from "./types";
import type { Env } from "./validators/env";

export function createApp(env: Env) {
  const app = new Hono<AppEnv>();
  app.use(
    "*",
    cors({
      origin: env.ORIGINS,
      credentials: true,
      allowHeaders: ["Content-Type"],
      allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    }),
  );

  app.get("/health", (c) => {
    return c.json({
      ok: true,
    });
  });
  app.route("/", routes);
  app.onError((err, c) => errorHandler(err, c));
  app.notFound((c) => notFound(c));
  return app;
}
