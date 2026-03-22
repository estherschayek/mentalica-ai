/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/therapist',
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
