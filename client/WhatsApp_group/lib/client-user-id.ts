const STORAGE_KEY = "mentalica-whatsapp-group-client-id"

function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID()
  }
  return `u-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`
}

/** Stable id per browser tab profile so messages aren’t all attributed to "current". */
export function getClientUserId(): string {
  if (typeof window === "undefined") return "ssr"
  try {
    let id = window.localStorage.getItem(STORAGE_KEY)
    if (!id) {
      id = randomId()
      window.localStorage.setItem(STORAGE_KEY, id)
    }
    return id
  } catch {
    return randomId()
  }
}
