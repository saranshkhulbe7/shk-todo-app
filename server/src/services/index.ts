import { prisma } from "../db/prisma";
import { valkey } from "../db/valkey";
import { TodoService } from "./todo.service";
import { AuthService } from "./auth.service";
import { SessionService } from "./session.service";

export const todoService = new TodoService();
export const sessionService = new SessionService(
  valkey,
  Number(process.env.SESSION_TTL_SECONDS ?? 604800),
);
export const authService = new AuthService(prisma, sessionService);

export { AuthService, SessionService, TodoService };
