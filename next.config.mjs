/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // נטפרי / MITM TLS: מאפשר ל-Turbopack להשתמש בתעודות מערכת (גם ל-Google Fonts וכו')
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
}

export default nextConfig
