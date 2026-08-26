import type { ContentfulStatusCode } from "hono/utils/http-status";

class ApiError extends Error {
  statusCode: ContentfulStatusCode;
  errors: unknown[];
  meta?: Record<string, unknown>;

  constructor(
    statusCode: ContentfulStatusCode,
    message: string = "Something went wrong",
    errors: unknown[] = [],
    stack: string = "",
    meta?: Record<string, unknown>,
  ) {
    super(message);

    this.statusCode = statusCode;
    this.errors = errors;
    this.meta = meta;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
