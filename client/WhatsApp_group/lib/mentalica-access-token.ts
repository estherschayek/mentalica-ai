/** Same key as client/user `persistAccessToken` — shared sessionStorage on one origin. */
const KEY = "mentalica_access_token"

export function readMentalicaAccessToken(): string | null {
  if (typeof window === "undefined") return null
  try {
    return sessionStorage.getItem(KEY)
  } catch {
    return null
  }
}
