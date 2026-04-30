import type { ApiResponse } from "@/lib/types"
import { readAccessToken } from "@/lib/current-session"

/** Must match `USER_API_INTERNAL_URL` / user-server `PORT` when developing locally. */
const DEV_USER_API_ORIGIN = "http://localhost:4004"

function resolveApiBase(): string {
  if (typeof process === "undefined") return ""
  const fromEnv = process.env.NEXT_PUBLIC_API_URL?.trim()
  if (fromEnv) return fromEnv.replace(/\/$/, "")
  // In dev, same-origin `/api/users` via Next rewrites often does not surface upstream
  // Set-Cookie to the browser, so `/auth/me` runs without cookies and `/home` bounces to login.
  if (process.env.NODE_ENV === "development") {
    return DEV_USER_API_ORIGIN.replace(/\/$/, "")
  }
  return ""
}

/**
 * Production: empty → same-origin `/api/users/...` (nginx → user-server).
 * Development: defaults to user API origin so httpOnly cookies work with CORS + credentials.
 * Override anytime with `NEXT_PUBLIC_API_URL`.
 */
export const API_BASE = resolveApiBase()

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const url = path.startsWith("http") ? path : `${API_BASE}${path}`
    const bearer = readAccessToken()
    const res = await fetch(url, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
        ...options?.headers,
      },
      ...options,
    })

    const body = await res.json().catch(() => ({}))

    if (!res.ok) {
      const err: ApiResponse<T> = {
        success: false,
        data: null,
        error: (body as { error?: string }).error || `HTTP ${res.status}`,
      }
      return err
    }

    return body as ApiResponse<T>
  } catch (err) {
    const out: ApiResponse<T> = {
      success: false,
      data: null,
      error: err instanceof Error ? err.message : "Network error",
    }
    return out
  }
}
