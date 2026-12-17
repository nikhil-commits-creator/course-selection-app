import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";

// Pooled connection string, reused across requests (Vercel Fluid compute).
const globalForDb = globalThis as unknown as { pool?: Pool };

export const pool =
  globalForDb.pool ??
  new Pool({ connectionString: process.env.DATABASE_URL });

if (!globalForDb.pool) {
  attachDatabasePool(pool);
  globalForDb.pool = pool;
}
