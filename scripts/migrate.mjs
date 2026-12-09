// Applies pending database migrations. Runs before the server starts (see the
// Dockerfile CMD), so a deploy never serves traffic against an old schema.
// Uses only drizzle-orm + postgres, which ship in the runtime image.
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";

const url = process.env.DATABASE_URL;
if (!url) {
  console.log("[migrate] DATABASE_URL not set; skipping migrations.");
  process.exit(0);
}

// Same SSL rule as src/lib/db/index.ts.
const ssl =
  process.env.DATABASE_SSL !== "disable" &&
  (process.env.DATABASE_SSL === "require" || process.env.DATABASE_SSL === "true" || process.env.NODE_ENV === "production");

const client = postgres(url, { max: 1, connect_timeout: 15, ...(ssl ? { ssl: "require" } : {}) });
try {
  await migrate(drizzle(client), { migrationsFolder: process.env.MIGRATIONS_DIR || "./drizzle" });
  console.log("[migrate] Migrations are up to date.");
} catch (error) {
  console.error("[migrate] Migration failed:", error);
  process.exitCode = 1;
} finally {
  await client.end({ timeout: 5 });
}
