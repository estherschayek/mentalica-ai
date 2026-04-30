import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/whatsapp-group",
  output: "standalone",
  async redirects() {
    return [
      { source: "/", destination: "/whatsapp-group", basePath: false, permanent: false },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
  turbopack: {
    root: __dirname,
  },
  async rewrites() {
    // Internal URL for server-side proxy only (Docker: http://whatsapp-group-server:4002).
    // With basePath: false, /api/facilitator/* at the site root proxies to Express — same pattern as admin /api/*.
    const backendUrl =
      process.env.CHAT_API_INTERNAL_URL?.trim() || "http://localhost:4002"
    const origin = backendUrl.replace(/\/$/, "")
    const userApi =
      process.env.USER_API_INTERNAL_URL?.trim() || "http://localhost:4004"
    const userOrigin = userApi.replace(/\/$/, "")
    return [
      {
        source: "/api/facilitator/:path*",
        destination: `${origin}/api/facilitator/:path*`,
        basePath: false,
      },
      {
        source: "/api/users/:path*",
        destination: `${userOrigin}/api/users/:path*`,
        basePath: false,
      },
    ]
  },
}

export default nextConfig
