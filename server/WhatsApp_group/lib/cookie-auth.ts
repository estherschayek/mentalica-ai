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

export async function fetchUserFromUserService(
  cookieHeader: string,
  userServiceBase: string
): Promise<UserServiceMe | null> {
  const base = userServiceBase.replace(/\/$/, "")
  try {
    const res = await fetch(`${base}/api/users/auth/me`, {
      headers: {
        cookie: cookieHeader,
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

export async function resolveUserFromCookies(
  cookieHeader: string | undefined,
  jwtSecret: string,
  userServiceBase: string
): Promise<ResolvedChatUser | null> {
  const token = parseCookieHeader(cookieHeader, "accessToken")
  if (!token) return null
  const verified = verifyAccessToken(token, jwtSecret)
  if (!verified) return null
  const profile = await fetchUserFromUserService(cookieHeader ?? "", userServiceBase)
  if (profile) {
    if (profile._id !== verified.userId) {
      return null
    }
    return {
      userId: profile._id,
      displayName: profile.name || profile.nickname || "Member",
      email: profile.email,
    }
  }
  return {
    userId: verified.userId,
    displayName: "Member",
    email: "",
  }
}
