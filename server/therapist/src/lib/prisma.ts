import "dotenv/config"
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

// Dev-only: unblock local connections when the certificate chain is self-signed/not trusted.
if (process.env.NODE_ENV !== "production") {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"
}

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

const connectionString = process.env.DATABASE_URL

let connectionStringForAdapter = connectionString!
if (connectionStringForAdapter) {
  try {
    const u = new URL(connectionStringForAdapter)
    u.searchParams.delete("sslmode")
    connectionStringForAdapter = u.toString()
  } catch {
    // ignore
  }
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    adapter: new PrismaPg({
      connectionString: connectionStringForAdapter,
      ssl: { rejectUnauthorized: false },
    } as any),
    log: ["error", "warn"],
  })

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma
}

