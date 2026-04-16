import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/admin',
  output: "standalone",
  async redirects() {
    return [
      { source: '/', destination: '/admin', basePath: false, permanent: false }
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
    // Internal URL for server-side proxy only (Docker: http://admin-server:4000). Do not use NEXT_PUBLIC_* here — that bakes URLs into the browser bundle.
    const backendUrl =
      process.env.ADMIN_API_INTERNAL_URL?.trim() ||
      process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
      "http://localhost:4000"
    const origin = backendUrl.replace(/\/$/, "")
    return [
      // Without basePath: false, Next prefixes these with /admin, so only /admin/api/* would match.
      // The app calls /api/admin/* at the site root — those must proxy to the Express API.
      {
        source: "/api/:path*",
        destination: `${origin}/api/:path*`,
        basePath: false,
      },
      {
        source: "/health",
        destination: `${origin}/health`,
        basePath: false,
      },
    ]
  },
}

export default nextConfig