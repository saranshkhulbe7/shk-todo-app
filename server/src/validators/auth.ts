import { z } from "zod";

const credentialsSchema = z
  .object({
    email: z.string().trim().email().max(320),
    password: z.string().min(8).max(128),
  })
  .strict();

export const signupSchema = credentialsSchema;
export const loginSchema = credentialsSchema;
