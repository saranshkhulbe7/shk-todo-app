import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { ZodError } from "zod";

import { ApiError } from "./api-error";

export const errorHandler = (err: Error, c: Context) => {
  console.error(err);

  if (err instanceof ApiError) {
    return c.json(
      {
        success: false,
        message: err.message,
        errors: err.errors,
        ...(err.meta ? { meta: err.meta } : {}),
      },
      err.statusCode,
    );
  }

  if (err instanceof HTTPException) {
    return c.json(
      {
        success: false,
        message: err.message,
        errors: [],
      },
      err.status,
    );
  }

  if (err instanceof ZodError) {
    return c.json(
      {
        success: false,
        message: "Validation failed",

        errors: err.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      400,
    );
  }

  return c.json(
    {
      success: false,
      message: "Internal server error",
      errors: [],
    },
    500,
  );
};

export const notFound = (c: Context) => {
  return c.json(
    {
      success: false,
      message: `Not Found - [${c.req.method}] ${c.req.path}`,
      errors: [],
    },
    404,
  );
};
