/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Browser calls same-origin /chat-proxy/... → Next forwards to Express (port 4000).
  // Avoids some cross-origin issues; backend must still run (npm run dev:server).
  async rewrites() {
    return [
      {
        source: "/chat-proxy/:path*",
        destination: "http://127.0.0.1:4000/:path*",
      },
    ]
  },
}

export default nextConfig
