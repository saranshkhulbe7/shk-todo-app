import { Hono } from "hono";

import { ApiError } from "../handlers/api-error";
import { ApiResponse } from "../handlers/api-response";
import { requireSessionAuth } from "../middleware/session-auth.middleware";

import { todoService } from "../services";
import type { AppEnv } from "../types";

import {
  zJsonValidator,
  zParamsValidator,
  zQueryValidator,
} from "../validators/zValidators";

import {
  createTodoSchema,
  listTodosQuerySchema,
  todoIdParamsSchema,
  updateTodoSchema,
} from "../validators/todo";

export const todoRouter = new Hono<AppEnv>();

todoRouter.use(requireSessionAuth);

todoRouter.post("/", zJsonValidator(createTodoSchema), async (c) => {
  const { title, description } = await c.req.json();
  const userId = c.get("userId");
  const todo = await todoService.create(userId, { title, description });
  return c.json(new ApiResponse(201, todo, "Todo created"), 201);
});

todoRouter.get("/", zQueryValidator(listTodosQuerySchema), async (c) => {
  const { status = "all" } = c.req.query();
  const userId = c.get("userId");
  const todos = await todoService.getAll(
    userId,
    status as "all" | "active" | "completed",
  );
  return c.json(new ApiResponse(200, todos, "Todos fetched"), 200);
});

todoRouter.get("/:id", zParamsValidator(todoIdParamsSchema), async (c) => {
  const { id } = c.req.param();
  const userId = c.get("userId");
  const todo = await todoService.getById(userId, Number(id));
  if (!todo) {
    throw new ApiError(404, "Todo not found");
  }
  return c.json(new ApiResponse(200, todo, "Todo fetched"), 200);
});

todoRouter.patch(
  "/:id",
  zParamsValidator(todoIdParamsSchema),
  zJsonValidator(updateTodoSchema),
  async (c) => {
    const { id } = c.req.param();
    const { title, description } = await c.req.json();
    const userId = c.get("userId");

    const todo = await todoService.update(userId, Number(id), {
      title,
      description,
    });

    if (!todo) {
      throw new ApiError(404, "Todo not found");
    }

    return c.json(new ApiResponse(200, todo, "Todo updated"), 200);
  },
);

todoRouter.patch(
  "/:id/complete",

  zParamsValidator(todoIdParamsSchema),

  async (c) => {
    const { id } = c.req.param();
    const userId = c.get("userId");

    const todo = await todoService.toggleComplete(userId, Number(id));

    if (!todo) {
      throw new ApiError(404, "Todo not found");
    }

    return c.json(
      new ApiResponse(
        200,
        todo,

        todo.completed ? "Todo completed" : "Todo marked active",
      ),
      200,
    );
  },
);

todoRouter.delete(
  "/:id",

  zParamsValidator(todoIdParamsSchema),

  async (c) => {
    const { id } = c.req.param();
    const userId = c.get("userId");

    const deleted = await todoService.softDelete(userId, Number(id));

    if (!deleted) {
      throw new ApiError(404, "Todo not found");
    }

    return c.json(new ApiResponse(200, null, "Todo deleted"), 200);
  },
);
