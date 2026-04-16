"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
const client_1 = require("./generated/prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const globalForBackendPrisma = globalThis;
const POOL_CONFIG_VERSION = "backend-v1-strip-sslmode";
function tlsModeKey() {
    return process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === "true"
        ? "strict"
        : "relaxed";
}
function connectionStringWithoutSslQueryParams(connectionString) {
    try {
        const u = new URL(connectionString);
        for (const k of ["sslmode", "sslrootcert", "sslcert", "sslkey"]) {
            u.searchParams.delete(k);
        }
        let out = u.toString();
        if (out.endsWith("?"))
            out = out.slice(0, -1);
        return out;
    }
    catch {
        return connectionString
            .replace(/[?&]sslmode=[^&]*/gi, "")
            .replace(/[?&]sslrootcert=[^&]*/gi, "")
            .replace(/\?&/g, "?")
            .replace(/&&+/g, "&")
            .replace(/[?&]$/g, "");
    }
}
/** Trim, strip BOM, strip one pair of outer quotes (common .env mistakes). */
function normalizeDatabaseUrl(raw) {
    let s = raw.trim();
    if (s.charCodeAt(0) === 0xfeff)
        s = s.slice(1).trim();
    if ((s.startsWith('"') && s.endsWith('"')) ||
        (s.startsWith("'") && s.endsWith("'"))) {
        s = s.slice(1, -1).trim();
    }
    return s;
}
/**
 * Do not use `new URL()` here: Supabase passwords often contain `@`, `#`, `:`, etc.
 * Those must be percent-encoded for URL parsers, but `pg` accepts the same string
 * the Supabase dashboard shows. We only sanity-check the prefix.
 */
function assertPostgresConnectionString(s) {
    if (!/^postgres(ql)?:\/\/.+/i.test(s)) {
        throw new Error("DATABASE_URL must start with postgres:// or postgresql:// (copy the URI from Supabase → Settings → Database).");
    }
}
function buildPoolConfig() {
    const raw = normalizeDatabaseUrl(process.env.DATABASE_URL ?? "");
    if (!raw)
        throw new Error("DATABASE_URL is not set");
    assertPostgresConnectionString(raw);
    const strict = tlsModeKey() === "strict";
    const connectionString = strict ? raw : connectionStringWithoutSslQueryParams(raw);
    return {
        connectionString,
        ...(!strict ? { ssl: { rejectUnauthorized: false } } : {}),
    };
}
function getPool() {
    const mode = `${tlsModeKey()}:${POOL_CONFIG_VERSION}`;
    if (globalForBackendPrisma.pgPool && globalForBackendPrisma.prismaTlsMode !== mode) {
        void globalForBackendPrisma.pgPool.end().catch(() => { });
        globalForBackendPrisma.pgPool = undefined;
        globalForBackendPrisma.prisma = undefined;
    }
    if (!globalForBackendPrisma.pgPool) {
        globalForBackendPrisma.pgPool = new pg_1.Pool(buildPoolConfig());
        globalForBackendPrisma.prismaTlsMode = mode;
    }
    return globalForBackendPrisma.pgPool;
}
// Prisma 7 may validate DATABASE_URL with URL parsing on queries. If you see ERR_INVALID_URL
// but `pg` works, encode the password in the URI (e.g. `encodeURIComponent(password)` in the userinfo).
exports.prisma = globalForBackendPrisma.prisma ??
    new client_1.PrismaClient({
        adapter: new adapter_pg_1.PrismaPg(getPool(), { disposeExternalPool: false }),
    });
if (process.env.NODE_ENV !== "production") {
    globalForBackendPrisma.prisma = exports.prisma;
}
