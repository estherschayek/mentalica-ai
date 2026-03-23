/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/therapist',
  output: "standalone",
  allowedDevOrigins: ['http://localhost:3001', 'http://127.0.0.1:3001', 'http://172.20.64.1:3001'],
  async redirects() {
    return [
      { source: '/', destination: '/therapist', basePath: false, permanent: false }
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
