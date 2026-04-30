import type { Request, Response, NextFunction } from "express"
import { resolveUserFromCookies, type ResolvedChatUser } from "../lib/cookie-auth.ts"

declare global {
  namespace Express {
    interface Request {
      mentalicaUser?: ResolvedChatUser | null
    }
  }
}

export function createExpressCookieAuthMiddleware(options: {
  jwtSecret: string
  userServiceBase: string
}) {
  return async function expressCookieAuth(req: Request, _res: Response, next: NextFunction) {
    try {
      const cookie = req.headers.cookie
      req.mentalicaUser = await resolveUserFromCookies(cookie, options.jwtSecret, options.userServiceBase)
    } catch {
      req.mentalicaUser = null
    }
    next()
  }
}
