import type { ApiResponse } from "@/lib/chatbot/types"

export const API_BASE =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL
    ? process.env.NEXT_PUBLIC_API_URL
    : "http://localhost:4000"

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    })

    const body = await res.json().catch(() => ({}))

    if (!res.ok) {
      return {
        success: false,
        data: null as unknown as T,
        error: (body as { error?: string }).error || `HTTP ${res.status}`,
      }
    }

    return body as ApiResponse<T>
  } catch (err) {
    return {
      success: false,
      data: null as unknown as T,
      error: err instanceof Error ? err.message : "Network error",
    }
  }
}
