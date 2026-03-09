import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/drizzle/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    host: "localhost",
    port: 5435,
    user: "postgres",
    password: "postgres",
    database: "db_sandbox",
    ssl: false,
  },
});
