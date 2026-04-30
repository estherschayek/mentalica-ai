import jwt from "jsonwebtoken"

/** Public user shape from user service `GET /api/users/auth/me` (`toUserPublic`). */
export type UserServiceMe = {
  _id: string
  firstName: string
  lastName: string
  nickname: string
  name: string
  email: string
  phoneNumber: string
  language: string
  avatar: string
  role: string
  locale: string
  dateOfBirth: string
  yearOfBirth: number
  gender: string
  isOnline: boolean
  lastActive: string
  groupIds: string[]
}

export function parseCookieHeader(cookieHeader: string | undefined, name: string): string | null {
  if (!cookieHeader) return null
  const parts = cookieHeader.split(";").map((p) => p.trim())
  const prefix = `${name}=`
  for (const p of parts) {
    if (p.startsWith(prefix)) {
      return decodeURIComponent(p.slice(prefix.length))
    }
  }
  return null
}

export function verifyAccessToken(token: string, secret: string): { userId: string } | null {
  try {
    const decoded = jwt.verify(token, secret) as { userId: string }
    if (!decoded?.userId) return null
    return { userId: decoded.userId }
  } catch {
    return null
  }
}

/** Load profile using a verified access JWT (same as browser / user-server /me). */
export async function fetchUserFromUserService(
  accessToken: string,
  userServiceBase: string
): Promise<UserServiceMe | null> {
  const base = userServiceBase.replace(/\/$/, "")
  try {
    const res = await fetch(`${base}/api/users/auth/me`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    })
    if (!res.ok) return null
    const json = (await res.json()) as { success?: boolean; data?: UserServiceMe }
    if (!json.success || !json.data) return null
    return json.data
  } catch {
    return null
  }
}

export interface ResolvedChatUser {
  userId: string
  displayName: string
  email: string
}

function extractAccessToken(
  cookieHeader: string | undefined,
  authorizationHeader: string | undefined
): string | null {
  if (authorizationHeader?.startsWith("Bearer ")) {
    const t = authorizationHeader.slice(7).trim()
    if (t) return t
  }
  return parseCookieHeader(cookieHeader, "accessToken")
}

/**
 * Resolve logged-in Mentalica user for HTTP or Socket.IO.
 * Token: `Authorization: Bearer` (preferred) or `accessToken` cookie.
 */
export async function resolveUserFromRequest(
  cookieHeader: string | undefined,
  authorizationHeader: string | undefined,
  jwtSecret: string,
  userServiceBase: string
): Promise<ResolvedChatUser | null> {
  if (!jwtSecret) return null
  const token = extractAccessToken(cookieHeader, authorizationHeader)
  if (!token) return null
  const verified = verifyAccessToken(token, jwtSecret)
  if (!verified) return null
  const profile = await fetchUserFromUserService(token, userServiceBase)
  if (profile) {
    if (profile._id !== verified.userId) {
      return null
    }
    return {
      userId: profile._id,
      displayName: profile.name || `${profile.firstName} ${profile.lastName}`.trim() || profile.nickname || "Member",
      email: profile.email,
    }
  }
  return {
    userId: verified.userId,
    displayName: "Member",
    email: "",
  }
}

/** @deprecated Use resolveUserFromRequest with authorization header when available */
export async function resolveUserFromCookies(
  cookieHeader: string | undefined,
  jwtSecret: string,
  userServiceBase: string
): Promise<ResolvedChatUser | null> {
  return resolveUserFromRequest(cookieHeader, undefined, jwtSecret, userServiceBase)
}
