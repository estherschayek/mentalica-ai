/** @type {import('next').NextConfig} */
// Marketing API server base URL (origin only). Set MARKETING_API_URL in .env for local dev.
const marketingApiUrl = process.env.MARKETING_API_URL || 'http://localhost:4003'

const nextConfig = {
  output: 'standalone', // Required for Docker deployment
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/marketing/:path*',
        destination: `${marketingApiUrl}/api/marketing/:path*`,
      },
    ]
  },
}

export default nextConfig
