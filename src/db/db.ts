import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

// Accept DATABASE_URL from the Worker environment
export function getDb(DATABASE_URL: string) {
  const sql = neon(DATABASE_URL);
  return drizzle({ client: sql });
}