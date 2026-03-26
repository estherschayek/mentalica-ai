import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  // In dev we just warn; the API routes will throw a clearer error when used.
  console.warn("MONGODB_URI is not set. MongoDB connections will fail until it is configured.")
}

interface MongooseCache {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

declare global {
  var _mongooseCache: MongooseCache | undefined
}

const globalCache = globalThis as unknown as { _mongooseCache?: MongooseCache }

if (!globalCache._mongooseCache) {
  globalCache._mongooseCache = { conn: null, promise: null }
}

const cache = globalCache._mongooseCache

export async function connectToDatabase() {
  if (cache.conn) {
    return cache.conn
  }

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not defined in the environment")
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI, {
      dbName: process.env.MONGODB_DB || undefined,
    })
  }

  cache.conn = await cache.promise
  return cache.conn
}

