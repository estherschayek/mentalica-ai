/**
 * Resolve Postgres user ids → display labels via user-server (internal API).
 */

const INTERNAL_HEADER = "x-mentalica-internal"

export async function fetchDisplayNamesForUserIds(
  userServiceBase: string,
  internalSecret: string,
  userIds: string[]
): Promise<Record<string, string>> {
  if (!internalSecret || userIds.length === 0) return {}

  const unique = [...new Set(userIds.filter(Boolean))].slice(0, 200)
  if (unique.length === 0) return {}

  const base = userServiceBase.replace(/\/$/, "")
  const url = `${base}/api/users/internal/display-names?ids=${encodeURIComponent(unique.join(","))}`

  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        [INTERNAL_HEADER]: internalSecret,
      },
    })
    if (!res.ok) return {}
    const json = (await res.json()) as { success?: boolean; data?: Record<string, string> }
    if (!json.success || !json.data || typeof json.data !== "object") return {}
    return json.data
  } catch {
    return {}
  }
}
