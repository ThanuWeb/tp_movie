import { z } from "zod";

export const EnvSchema = z.object({
  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive(),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_NAME: z.string().min(1),
  PORT: z.coerce.number().int().positive().optional(),
});

// Validate env on startup
EnvSchema.parse(process.env);