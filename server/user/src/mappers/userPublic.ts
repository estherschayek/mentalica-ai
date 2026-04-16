/** Matches `User` rows loaded with `include: { groups: { select: { id: true } } }`. */
export interface UserWithGroups {
  id: string
  firstName: string
  lastName: string
  nickname: string
  email: string
  phoneNumber: string
  language: string
  avatar: string
  role: "participant" | "facilitator" | "admin"
  locale: "en" | "he" | "de" | "es" | "it" | "fr" | "ar" | "ru"
  dateOfBirth: Date
  gender: "male" | "female" | "other"
  isOnline: boolean
  lastActive: Date
  groups: { id: string }[]
}

/** Display name from `firstName` / `lastName` / `nickname`, or legacy `name` if present. */
export function userDisplayName(user: {
  firstName?: string | null
  lastName?: string | null
  nickname?: string | null
  name?: string | null
}): string {
  const full = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
  if (full) return full
  if (user.nickname) return user.nickname
  if (user.name) return user.name
  return ""
}

export interface UserPublic {
  _id: string
  firstName: string
  lastName: string
  nickname: string
  /** Convenience: full name or nickname (for existing UI). */
  name: string
  email: string
  phoneNumber: string
  language: string
  avatar: string
  role: UserWithGroups["role"]
  locale: UserWithGroups["locale"]
  /** ISO 8601 */
  dateOfBirth: string
  /** Derived from dateOfBirth (UTC year), for legacy UI. */
  yearOfBirth: number
  gender: UserWithGroups["gender"]
  isOnline: boolean
  lastActive: string
  groupIds: string[]
}

export function toUserPublic(user: UserWithGroups): UserPublic {
  return {
    _id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    nickname: user.nickname,
    name: userDisplayName(user),
    email: user.email,
    phoneNumber: user.phoneNumber,
    language: user.language,
    avatar: user.avatar,
    role: user.role,
    locale: user.locale,
    dateOfBirth: user.dateOfBirth.toISOString(),
    yearOfBirth: user.dateOfBirth.getUTCFullYear(),
    gender: user.gender,
    isOnline: user.isOnline,
    lastActive: user.lastActive.toISOString(),
    groupIds: user.groups.map((g) => g.id),
  }
}
