import { z } from "zod";

export const DEFAULT_SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;

const envVariables = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  VALKEY_URL: z.string().url("VALKEY_URL must be a valid Redis/Valkey URL"),
  SESSION_TTL_SECONDS: z.coerce
    .number()
    .int()
    .positive()
    .default(DEFAULT_SESSION_TTL_SECONDS),
  ORIGINS: z
    .string()
    .default("http://localhost:5173")
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
    ),
});

export type Env = z.infer<typeof envVariables>;

export const parsedEnv = (): Env => {
  const result = envVariables.safeParse(process.env);
  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      errorMessage: issue.message,
    }));
    console.error({
      message: "Invalid environment variables",
      errors,
    });
    process.exit(1);
  }
  return result.data;
};
