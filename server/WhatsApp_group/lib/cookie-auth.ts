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

/**
 * Load profile from user-server `GET /api/users/auth/me`.
 * Forwards browser Cookie (refresh + access) and Bearer so /me can refresh an expired access JWT.
 */
export async function fetchUserMeFromUserService(
  userServiceBase: string,
  opts: { cookieHeader?: string; authorizationHeader?: string }
): Promise<UserServiceMe | null> {
  const base = userServiceBase.replace(/\/$/, "")
  const headers: Record<string, string> = { Accept: "application/json" }
  const auth = opts.authorizationHeader?.trim()
  if (auth) headers.Authorization = auth
  const cookie = opts.cookieHeader?.trim()
  if (cookie) headers.Cookie = cookie
  if (!auth && !cookie) return null
  try {
    const res = await fetch(`${base}/api/users/auth/me`, { headers })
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

/**
 * Resolve logged-in Mentalica user for HTTP or Socket.IO.
 * Delegates to user-server `/me` (handles access expiry + refresh cookie).
 */
export async function resolveUserFromRequest(
  cookieHeader: string | undefined,
  authorizationHeader: string | undefined,
  jwtSecret: string,
  userServiceBase: string
): Promise<ResolvedChatUser | null> {
  if (!jwtSecret) return null
  const profile = await fetchUserMeFromUserService(userServiceBase, {
    cookieHeader,
    authorizationHeader,
  })
  if (!profile) return null
  return {
    userId: profile._id,
    displayName:
      profile.name ||
      `${profile.firstName} ${profile.lastName}`.trim() ||
      profile.nickname ||
      "Member",
    email: profile.email,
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
