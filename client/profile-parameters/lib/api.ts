/**
 * Public API base URL (browser). Set NEXT_PUBLIC_API_BASE_URL in .env / hosting.
 * Example production: https://api.yourdomain.com
 */
export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(
    /\/$/,
    ''
  )
}
