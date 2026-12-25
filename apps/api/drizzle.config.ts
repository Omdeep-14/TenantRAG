import {env} from "./src/config/env"
import { defineConfig } from "drizzle-kit";

if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
}

export default defineConfig({
    schema: "./src/db/schema/*.ts",
    out: "./src/db/migrations",
    dialect: "postgresql",
    dbCredentials: {
        url: env.DATABASE_URL,
    },
    strict: true,
    verbose: true,
});