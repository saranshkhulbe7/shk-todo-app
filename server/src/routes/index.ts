import { Hono } from "hono";
import type { AppEnv } from "../types";
import { authRouter } from "./auth";
import { todoRouter } from "./todo";

export const routes = new Hono<AppEnv>();

routes.route("/auth", authRouter);
routes.route("/todo", todoRouter);
