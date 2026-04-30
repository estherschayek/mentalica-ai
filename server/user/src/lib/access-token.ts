import type { Request } from "express"

/** Cookie (production / same-origin) or Authorization: Bearer (local dev cross-origin). */
export function accessTokenFromRequest(req: Request): string | undefined {
  const c = req.cookies?.accessToken
  if (typeof c === "string" && c.length > 0) return c
  const auth = req.headers.authorization
  if (typeof auth === "string" && auth.startsWith("Bearer ")) {
    const t = auth.slice(7).trim()
    if (t.length > 0) return t
  }
  return undefined
}
