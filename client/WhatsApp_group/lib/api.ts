// =============================================================================
// Mentalica - API Service Layer
// =============================================================================
// This module abstracts frontend communication with backend endpoints.
// A few endpoints still use temporary local mock responses.
// =============================================================================

import type {
  Group,
  GroupWithDetails,
  Message,
  MessagePage,
  SendMessagePayload,
  UrgentAlert,
  DashboardStats,
  FlaggedMessageItem,
  User,
  PrivateChatSession,
  ApiResponse,
} from "./types"
import type { Locale } from "./i18n"
import { mockGroup, mockMessages } from "./mock-data"
import { readMentalicaAccessToken } from "./mentalica-access-token"

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const API_BASE = process.env.NEXT_PUBLIC_API_URL || ""

const chatApiInternalBase = (
  process.env.CHAT_API_INTERNAL_URL || "http://localhost:4000"
).replace(/\/$/, "")

/**
 * Chat HTTP base (aligned with admin client: root `/api/...` + Next rewrite with basePath: false).
 * - NEXT_PUBLIC_CHAT_API_URL unset: browser uses same-origin `/api/facilitator/...` (rewritten to CHAT_API_INTERNAL_URL); RSC uses CHAT_API_INTERNAL_URL.
 * - NEXT_PUBLIC_CHAT_API_URL="": production same-origin `/api/facilitator/...`; server uses CHAT_API_INTERNAL_URL.
 * - Non-empty: full base URL to the chat API.
 */
function getChatHttpBase(): string {
  const raw = process.env.NEXT_PUBLIC_CHAT_API_URL
  if (raw !== undefined) {
    const trimmed = raw.trim()
    if (trimmed === "") {
      if (typeof window !== "undefined") return ""
      return chatApiInternalBase
    }
    return trimmed.replace(/\/$/, "")
  }
  if (typeof window !== "undefined") return ""
  return chatApiInternalBase
}

function chatHttpUrl(path: string): string {
  const base = getChatHttpBase()
  const p = path.startsWith("/") ? path : `/${path}`
  return `${base}${p}`
}

function facilitatorHttpUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`
  return chatHttpUrl(`/api/facilitator${p}`)
}

async function parseJsonResponse<T>(res: Response): Promise<T | null> {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text) as T
  } catch {
    return null
  }
}

function getAuthHeaders(): HeadersInit {
  const token = typeof window !== "undefined" ? readMentalicaAccessToken() : null
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

// ---------------------------------------------------------------------------
// Auth Endpoints
// ---------------------------------------------------------------------------

/** Response body from server/user `GET /api/users/auth/me` (`toUserPublic`). */
type AuthMePayload = {
  _id: string
  name: string
  email: string
  avatar: string
  role: User["role"]
  locale: Locale
  isOnline: boolean
  lastActive: string
  dateOfBirth: string
  groupIds: string[]
}

function mapAuthMeToUser(data: AuthMePayload): User {
  return {
    id: data._id,
    name: data.name,
    email: data.email,
    avatar: data.avatar || "/placeholder.svg?height=40&width=40",
    role: data.role,
    locale: data.locale as Locale,
    isOnline: data.isOnline,
    joinedDate: data.dateOfBirth ? data.dateOfBirth.slice(0, 10) : "",
    lastActive: data.lastActive,
    groupIds: data.groupIds ?? [],
  }
}

/**
 * GET /api/users/auth/me (same-origin; session cookies)
 */
export async function getCurrentUser(): Promise<ApiResponse<User>> {
  try {
    const token = typeof window !== "undefined" ? readMentalicaAccessToken() : null
    const res = await fetch("/api/users/auth/me", {
      credentials: "include",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
    if (res.status === 401) {
      return { success: false, error: "Not authenticated" }
    }
    const json = await parseJsonResponse<{ success?: boolean; data?: AuthMePayload; error?: string }>(res)
    if (!res.ok || !json?.success || !json.data) {
      return {
        success: false,
        error: json?.error ?? `Auth request failed (${res.status})`,
      }
    }
    return { success: true, data: mapAuthMeToUser(json.data) }
  } catch {
    return { success: false, error: "Network error loading session" }
  }
}

// ---------------------------------------------------------------------------
// Group Endpoints
// ---------------------------------------------------------------------------

/**
 * GET /api/groups/:groupId
 * Returns full group details including members and facilitator
 */
export async function fetchGroup(groupId: string): Promise<ApiResponse<GroupWithDetails>> {
  // Temporary mock response until group endpoint is wired.
  // const res = await fetch(`${API_BASE}/api/groups/${groupId}`, { headers: getAuthHeaders() })
  // return res.json()

  void groupId
  const onlineCount = mockGroup.members.filter((m) => m.isOnline).length
  return {
    success: true,
    data: {
      id: "group-1",
      name: mockGroup.name,
      description: mockGroup.description,
      facilitatorId: "facilitator-1",
      createdAt: "2025-10-01",
      maxMembers: 12,
      isActive: true,
      tags: ["anxiety", "stress"],
      facilitator: {
        id: "facilitator-1",
        name: mockGroup.facilitator.name,
        email: mockGroup.facilitator.email,
        avatar: mockGroup.facilitator.avatar,
        role: "facilitator",
        locale: "en",
        isOnline: mockGroup.facilitator.isOnline,
        joinedDate: "2025-09-01",
        lastActive: new Date().toISOString(),
        groupIds: ["group-1"],
      },
      members: mockGroup.members.map((m) => ({
        id: m.id,
        name: m.name,
        email: `${m.name.toLowerCase().replace(/\s/g, ".")}@mentalica.com`,
        avatar: m.avatar,
        role: "participant" as const,
        locale: "en" as Locale,
        isOnline: m.isOnline,
        joinedDate: m.joinedDate,
        lastActive: m.lastActive,
        groupIds: ["group-1"],
      })),
      onlineCount,
      messageCount: mockMessages.length,
    },
  }
}

/**
 * GET /api/groups/:groupId/members
 * Returns all members of a group
 */
export async function getMembers(groupId: string): Promise<ApiResponse<User[]>> {
  // Temporary mock response derived from fetchGroup().
  // const res = await fetch(`${API_BASE}/api/groups/${groupId}/members`, { headers: getAuthHeaders() })
  // return res.json()

  const group = await fetchGroup(groupId)
  if (!group.success) return group
  return { success: true, data: group.data.members }
}

// ---------------------------------------------------------------------------
// Message Endpoints
// ---------------------------------------------------------------------------

/**
 * GET /api/facilitator/groups/:groupId/messages?cursor=xxx&limit=50
 * Returns paginated messages for a group (newest first) from the chat backend (MongoDB).
 */
export async function fetchMessages(
  groupId: string,
  cursor?: string,
  limit = 50
): Promise<ApiResponse<MessagePage>> {
  try {
    const params = new URLSearchParams({ limit: String(limit) })
    if (cursor) params.set("cursor", cursor)
    const res = await fetch(
      `${facilitatorHttpUrl(`/groups/${groupId}/messages`)}?${params}`,
      {
        headers: getAuthHeaders(),
        credentials: "include",
        cache: "no-store",
      }
    )
    const json = await parseJsonResponse<ApiResponse<MessagePage> & { data?: MessagePage }>(res)
    if (!res.ok || !json) {
      return {
        success: false,
        error:
          json && "error" in json && json.error
            ? String(json.error)
            : `Chat server unreachable (${res.status}). Run npm run dev:server on port 4000.`,
      }
    }
    return {
      success: true,
      data: json.data ?? { messages: [], nextCursor: null, hasMore: false },
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching messages from chat backend:", error)
    return {
      success: false,
      error:
        "Network error (chat API). Start the backend: npm run dev:server (port 4000), then refresh.",
    }
  }
}

/**
 * POST /api/facilitator/messages
 * Sends a new message. Server will:
 *   1. Run AI moderation (app/api/moderate/route.ts)
 *   2. If safe, broadcast via WebSocket to all group members
 *   3. Trigger translation via app/api/translate/route.ts
 *   4. Return the message with server-generated ID and moderation status
 */
export async function sendMessage(
  payload: SendMessagePayload
): Promise<ApiResponse<Message>> {
  try {
    const res = await fetch(facilitatorHttpUrl("/messages"), {
      method: "POST",
      headers: getAuthHeaders(),
      credentials: "include",
      body: JSON.stringify({
        userId: payload.userId,
        groupId: payload.groupId,
        text: payload.text,
        ...(payload.senderName ? { senderName: payload.senderName } : {}),
      }),
    })

    if (!res.ok) {
      const errJson = await parseJsonResponse<{ error?: string }>(res)
      return {
        success: false,
        error:
          errJson?.error ??
          `Failed to send message: ${res.status} ${res.statusText}. Is dev:server running?`,
      }
    }

    const json = (await parseJsonResponse<ApiResponse<Message>>(res)) as ApiResponse<Message> | null
    if (!json) {
      return {
        success: false,
        error: "Invalid response from chat server",
      }
    }
    return json
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error sending message to chat backend:", error)
    return {
      success: false,
      error: "Network error while sending message",
    }
  }
}

// ---------------------------------------------------------------------------
// Translation
// ---------------------------------------------------------------------------

/**
 * POST /api/translate
 * Translates text to target locales using AI
 */
export async function translateText(
  text: string,
  targetLocales: Locale[]
): Promise<Record<string, string>> {
  try {
    const res = await fetch(`${API_BASE}/api/translate`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ text, locales: targetLocales }),
    })
    if (!res.ok) return {}
    const data = await res.json()
    return data.translations ?? {}
  } catch {
    return {}
  }
}

// ---------------------------------------------------------------------------
// Urgent Alerts
// ---------------------------------------------------------------------------

/**
 * POST /api/facilitator/alerts
 * Sends an urgent alert to the facilitator queue.
 */
export async function sendUrgentAlert(
  groupId: string,
  message: string
): Promise<ApiResponse<UrgentAlert>> {
  const res = await fetch(facilitatorHttpUrl("/alerts"), {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ groupId, message }),
  })
  const json = await parseJsonResponse<ApiResponse<UrgentAlert>>(res)
  if (!res.ok || !json) {
    const errBody = json as { error?: string } | null
    return {
      success: false,
      error: errBody?.error ?? `Failed to send alert: ${res.status} ${res.statusText}`,
    }
  }
  return json
}

/**
 * GET /api/facilitator/alerts?groupId=xxx&status=pending
 * Returns alerts for the facilitator dashboard
 */
export async function fetchAlerts(
  groupId?: string,
  status?: string
): Promise<ApiResponse<UrgentAlert[]>> {
  const params = new URLSearchParams()
  if (groupId) params.set("groupId", groupId)
  if (status) params.set("status", status)
  const qs = params.toString()
  const res = await fetch(`${facilitatorHttpUrl("/alerts")}${qs ? `?${qs}` : ""}`, {
    headers: getAuthHeaders(),
    cache: "no-store",
  })
  const json = await parseJsonResponse<ApiResponse<UrgentAlert[]>>(res)
  if (!res.ok || !json) {
    const errBody = json as { error?: string } | null
    return {
      success: false,
      error: errBody?.error ?? `Failed to fetch alerts: ${res.status} ${res.statusText}`,
    }
  }
  return json
}

/**
 * PATCH /api/facilitator/alerts/:alertId
 * Updates alert status (acknowledge / resolve)
 */
export async function updateAlert(
  alertId: string,
  update: { status: string; notes?: string }
): Promise<ApiResponse<UrgentAlert>> {
  const res = await fetch(facilitatorHttpUrl(`/alerts/${alertId}`), {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(update),
  })
  const json = await parseJsonResponse<ApiResponse<UrgentAlert>>(res)
  if (!res.ok || !json) {
    const errBody = json as { error?: string } | null
    return {
      success: false,
      error: errBody?.error ?? `Failed to update alert: ${res.status} ${res.statusText}`,
    }
  }
  return json
}

// ---------------------------------------------------------------------------
// Private Chat (Chatbot)
// ---------------------------------------------------------------------------

/**
 * POST /api/private-chat
 * Starts a new private chatbot session
 */
export async function startPrivateChat(): Promise<ApiResponse<PrivateChatSession>> {
  // Temporary mock response until private chat endpoint is wired.
  // const res = await fetch(`${API_BASE}/api/private-chat`, {
  //   method: "POST",
  //   headers: getAuthHeaders(),
  // })
  // return res.json()

  return {
    success: true,
    data: {
      id: Date.now().toString(),
      userId: "current",
      startedAt: new Date().toISOString(),
      messages: [],
    },
  }
}

// ---------------------------------------------------------------------------
// Facilitator Dashboard
// ---------------------------------------------------------------------------

/**
 * GET /api/facilitator/dashboard/stats
 * Returns aggregate statistics for the facilitator dashboard
 */
export async function fetchDashboardStats(): Promise<ApiResponse<DashboardStats>> {
  const res = await fetch(facilitatorHttpUrl("/dashboard/stats"), {
    headers: getAuthHeaders(),
    cache: "no-store",
  })
  const json = await parseJsonResponse<ApiResponse<DashboardStats>>(res)
  if (!res.ok || !json) {
    const errBody = json as { error?: string } | null
    return {
      success: false,
      error: errBody?.error ?? `Failed to fetch dashboard stats: ${res.status} ${res.statusText}`,
    }
  }
  return json
}

/**
 * GET /api/facilitator/dashboard/flagged-messages
 * Returns messages flagged by AI moderation
 */
export async function fetchFlaggedMessages(): Promise<ApiResponse<FlaggedMessageItem[]>> {
  const res = await fetch(facilitatorHttpUrl("/dashboard/flagged-messages"), {
    headers: getAuthHeaders(),
    cache: "no-store",
  })
  const json = await parseJsonResponse<ApiResponse<FlaggedMessageItem[]>>(res)
  if (!res.ok || !json) {
    const errBody = json as { error?: string } | null
    return {
      success: false,
      error: errBody?.error ?? `Failed to fetch flagged messages: ${res.status} ${res.statusText}`,
    }
  }
  return json
}
