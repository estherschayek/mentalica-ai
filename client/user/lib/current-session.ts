import type { UserPublic } from "./types"

const USER_KEY = "mentalica_user_public"
const REG_META_KEY = "mentalica_registration_meta"
/** Short-lived JWT mirror for local dev when API is cross-origin (cookies may not attach). Not used in production same-origin flow. */
const ACCESS_TOKEN_KEY = "mentalica_access_token"

export type RegistrationMeta = {
  registrationToken: string
  channel: "email" | "phone"
  email: string | null
  phone: string | null
}

export function persistUserPublic(user: UserPublic): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  } catch {
    /* ignore */
  }
}

export function readPersistedUser(): UserPublic | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (!raw) return null
    return JSON.parse(raw) as UserPublic
  } catch {
    return null
  }
}

export function clearPersistedUser(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(USER_KEY)
}

export function setRegistrationMeta(meta: RegistrationMeta): void {
  if (typeof window === "undefined") return
  sessionStorage.setItem(REG_META_KEY, JSON.stringify(meta))
}

export function getRegistrationMeta(): RegistrationMeta | null {
  if (typeof window === "undefined") return null
  try {
    const raw = sessionStorage.getItem(REG_META_KEY)
    if (!raw) return null
    return JSON.parse(raw) as RegistrationMeta
  } catch {
    return null
  }
}

export function clearRegistrationMeta(): void {
  if (typeof window === "undefined") return
  sessionStorage.removeItem(REG_META_KEY)
}

export function persistAccessToken(token: string): void {
  if (typeof window === "undefined") return
  try {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token)
  } catch {
    /* ignore */
  }
}

export function readAccessToken(): string | null {
  if (typeof window === "undefined") return null
  try {
    return sessionStorage.getItem(ACCESS_TOKEN_KEY)
  } catch {
    return null
  }
}

export function clearAccessToken(): void {
  if (typeof window === "undefined") return
  sessionStorage.removeItem(ACCESS_TOKEN_KEY)
}

export function clearAllClientAuth(): void {
  clearPersistedUser()
  clearRegistrationMeta()
  clearAccessToken()
}
