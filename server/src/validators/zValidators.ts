import { zValidator } from "@hono/zod-validator";
import { HTTPException } from "hono/http-exception";
import type { z } from "zod";

type ValidatorOptions = {
  customErrorMessage?: string;
};

export function zJsonValidator<T extends z.ZodType>(
  schema: T,
  options?: ValidatorOptions,
) {
  return zValidator("json", schema, (result) => {
    if (!result.success) {
      if (options?.customErrorMessage) {
        throw new HTTPException(400, {
          message: options.customErrorMessage,
        });
      }

      throw result.error;
    }
  });
}

export function zParamsValidator<T extends z.ZodType>(
  schema: T,
  options?: ValidatorOptions,
) {
  return zValidator("param", schema, (result) => {
    if (!result.success) {
      if (options?.customErrorMessage) {
        throw new HTTPException(400, {
          message: options.customErrorMessage,
        });
      }

      throw result.error;
    }
  });
}

export function zQueryValidator<T extends z.ZodType>(schema: T) {
  return zValidator("query", schema, (result) => {
    if (!result.success) {
      throw result.error;
    }
  });
}
