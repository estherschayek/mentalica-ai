import { PrismaClient } from "@/lib/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool, type PoolConfig } from "pg"

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
  pgPool?: Pool
  /** מונע שימוש ב-pool ישן לאחר שינוי מדיניות TLS */
  prismaTlsMode?: string
}

const POOL_CONFIG_VERSION = "v5-strip-sslmode"

/**
 * נטפרי / פרוקסי ארגוני מחליף TLS → Node מדווח "self-signed certificate in certificate chain".
 *
 * ב־pg החדש, `sslmode=require` ב־URL מטופל כמו verify-full ודורש שרשרת תעודות תקינה —
 * זה דורס את `rejectUnauthorized: false` של ה־Pool. לכן במצב "relaxed" אנחנו מסירים
 * sslmode מה־URL ומגדירים TLS רק דרך אובייקט ssl של ה־Pool.
 *
 * בפרודקשן עם תעודות תקינות: DATABASE_SSL_REJECT_UNAUTHORIZED=true
 */
function tlsModeKey(): "strict" | "relaxed" {
  return process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === "true"
    ? "strict"
    : "relaxed"
}

/** מסיר פרמטרי ssl מה-query כדי שלא ייכפה verify-full דרך connection string */
function connectionStringWithoutSslQueryParams(connectionString: string): string {
  try {
    const u = new URL(connectionString)
    const keysToRemove = [
      "sslmode",
      "sslrootcert",
      "sslcert",
      "sslkey",
    ]
    for (const k of keysToRemove) {
      u.searchParams.delete(k)
    }
    let out = u.toString()
    if (out.endsWith("?")) {
      out = out.slice(0, -1)
    }
    return out
  } catch {
    return connectionString
      .replace(/[?&]sslmode=[^&]*/gi, "")
      .replace(/[?&]sslrootcert=[^&]*/gi, "")
      .replace(/\?&/g, "?")
      .replace(/&&+/g, "&")
      .replace(/[?&]$/g, "")
  }
}

function buildPoolConfig(): PoolConfig {
  const raw = process.env.DATABASE_URL
  if (!raw) {
    throw new Error("DATABASE_URL is not set")
  }

  const strict = tlsModeKey() === "strict"

  const connectionString = strict
    ? raw
    : connectionStringWithoutSslQueryParams(raw)

  return {
    connectionString,
    ...(!strict ? { ssl: { rejectUnauthorized: false } } : {}),
  }
}

function getPool(): Pool {
  const mode = `${tlsModeKey()}:${POOL_CONFIG_VERSION}`
  if (
    globalForPrisma.pgPool &&
    globalForPrisma.prismaTlsMode !== mode
  ) {
    void globalForPrisma.pgPool.end().catch(() => {})
    globalForPrisma.pgPool = undefined
    globalForPrisma.prisma = undefined
  }

  if (!globalForPrisma.pgPool) {
    globalForPrisma.pgPool = new Pool(buildPoolConfig())
    globalForPrisma.prismaTlsMode = mode
  }
  return globalForPrisma.pgPool
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg(getPool(), { disposeExternalPool: false }),
  })

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma
}
