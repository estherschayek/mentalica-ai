/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/therapist',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
