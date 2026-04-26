require("dotenv").config();

const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("@prisma/client");

const isProd = process.env.NODE_ENV === "production";
/**
 * Some networks / local stacks still fail TLS (self-signed in chain) even with
 * ssl.rejectUnauthorized = false on pg, unless process-level TLS is relaxed.
 * - Production: only when ALLOW_INSECURE_DB_TLS=1|true
 * - Non-production: on by default, set ALLOW_INSECURE_DB_TLS=false to disable
 */
const useInsecureTls =
  process.env.ALLOW_INSECURE_DB_TLS === "1" ||
  process.env.ALLOW_INSECURE_DB_TLS === "true" ||
  (!isProd && process.env.ALLOW_INSECURE_DB_TLS !== "false");

if (useInsecureTls) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: useInsecureTls ? { rejectUnauthorized: false } : undefined,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

module.exports = { pool, prisma };
