/** Client-side flow flags until backend auth is wired. */

export const AUTH_STORAGE = {
  registered: "mentalica_registered",
  loggedIn: "mentalica_logged_in",
} as const

export function isBrowser(): boolean {
  return typeof window !== "undefined"
}

export function isRegisteredClient(): boolean {
  if (!isBrowser()) return false
  return localStorage.getItem(AUTH_STORAGE.registered) === "1"
}

export function isLoggedInClient(): boolean {
  if (!isBrowser()) return false
  return localStorage.getItem(AUTH_STORAGE.loggedIn) === "1"
}

export function markRegistered(): void {
  localStorage.setItem(AUTH_STORAGE.registered, "1")
}

export function clearRegisteredClient(): void {
  if (!isBrowser()) return
  localStorage.removeItem(AUTH_STORAGE.registered)
}

export function markLoggedIn(): void {
  localStorage.setItem(AUTH_STORAGE.loggedIn, "1")
}

/** Call when the server session is invalid so /login does not auto-redirect away incorrectly. */
export function clearLoggedInClient(): void {
  if (!isBrowser()) return
  localStorage.removeItem(AUTH_STORAGE.loggedIn)
}
