import { z } from "zod";

export const todoIdParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createTodoSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    description: z.string().trim().max(2000).nullable().optional(),
  })
  .strict();

export const updateTodoSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    description: z.string().trim().max(2000).nullable().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export const listTodosQuerySchema = z.object({
  status: z.enum(["all", "active", "completed"]).default("all"),
});
