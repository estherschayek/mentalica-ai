import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/user",
  output: "standalone",
  async redirects() {
    return [{ source: "/", destination: "/user", basePath: false, permanent: false }]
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
    resolveAlias: {
      tailwindcss: path.join(__dirname, "node_modules/tailwindcss"),
      "tw-animate-css": path.join(__dirname, "node_modules/tw-animate-css"),
    },
  },
  async rewrites() {
    const backendUrl =
      process.env.USER_API_INTERNAL_URL?.trim() || "http://localhost:4004"
    const origin = backendUrl.replace(/\/$/, "")
    return [
      {
        source: "/api/users/:path*",
        destination: `${origin}/api/users/:path*`,
        basePath: false,
      },
    ]
  },
}

export default nextConfig
