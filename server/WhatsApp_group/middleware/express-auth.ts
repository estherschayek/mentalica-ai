import type { Request, Response, NextFunction } from "express"
import { resolveUserFromRequest, type ResolvedChatUser } from "../lib/cookie-auth.ts"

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
      const authorization = req.headers.authorization
      req.mentalicaUser = await resolveUserFromRequest(
        cookie,
        authorization,
        options.jwtSecret,
        options.userServiceBase
      )
    } catch {
      req.mentalicaUser = null
    }
    next()
  }
}
