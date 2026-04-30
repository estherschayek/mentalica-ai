// =============================================================================
// Mentalica — API / WebSocket domain types (source of truth for backend/frontend)
// =============================================================================

import type { Locale } from "./locale.ts"

// ---------------------------------------------------------------------------
// User & Auth
// ---------------------------------------------------------------------------

export type UserRole = "participant" | "facilitator" | "admin"

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: UserRole
  locale: Locale
  isOnline: boolean
  joinedDate: string
  lastActive: string
  groupIds: string[]
}

export interface Session {
  userId: string
  token: string
  expiresAt: string
  user: User
}

export interface AuthCredentials {
  email: string
  password: string
}

// ---------------------------------------------------------------------------
// Group
// ---------------------------------------------------------------------------

export interface Group {
  id: string
  name: string
  description: string
  facilitatorId: string
  createdAt: string
  maxMembers: number
  isActive: boolean
  tags: string[]
}

export interface GroupWithDetails extends Group {
  facilitator: User
  members: User[]
  onlineCount: number
  messageCount: number
}

// ---------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------

export type MessageStatus = "pending" | "sent" | "moderated" | "flagged" | "removed"

export interface Message {
  id: string
  groupId: string
  senderId: string
  senderName: string
  text: string
  originalLocale: Locale
  translations: Record<string, string>
  timestamp: string
  sequenceNumber?: number
  status: MessageStatus
  moderationResult?: ModerationResult
  isOwn: boolean
}

export interface SendMessagePayload {
  groupId: string
  text: string
  locale: Locale
  /** Client-generated stable id (per device/session) for sender attribution and realtime dedupe. */
  userId: string
  /** Ignored unless request is authenticated as this user (spoofing guard). */
  senderName?: string
}

export interface MessagePage {
  messages: Message[]
  nextCursor: string | null
  hasMore: boolean
}

// ---------------------------------------------------------------------------
// AI Moderation
// ---------------------------------------------------------------------------

export type ModerationSeverity = "low" | "medium" | "high" | "critical"

export type ModerationFlag =
  | "self_harm"
  | "crisis_language"
  | "harmful_content"
  | "harassment"
  | "spam"
  | "personal_info"
  | "off_topic"

export interface ModerationResult {
  safe: boolean
  flags: ModerationFlag[]
  severity: ModerationSeverity
  confidence: number
  suggestedAction: "allow" | "flag_for_review" | "block" | "alert_facilitator"
  explanation: string
}

// ---------------------------------------------------------------------------
// Urgent Alerts
// ---------------------------------------------------------------------------

export type AlertStatus = "pending" | "acknowledged" | "resolved"

export interface UrgentAlert {
  id: string
  groupId: string
  userId: string
  userName: string
  message: string
  timestamp: string
  status: AlertStatus
  acknowledgedBy?: string
  acknowledgedAt?: string
  resolvedAt?: string
  notes?: string
}

// ---------------------------------------------------------------------------
// Private Chat (Chatbot)
// ---------------------------------------------------------------------------

export interface PrivateChatSession {
  id: string
  userId: string
  startedAt: string
  endedAt?: string
  messages: PrivateChatMessage[]
}

export interface PrivateChatMessage {
  id: string
  sessionId: string
  role: "user" | "assistant"
  text: string
  timestamp: string
}

// ---------------------------------------------------------------------------
// WebSocket Events
// ---------------------------------------------------------------------------

export interface WSEventMap {
  "message:send": { groupId: string; text: string; locale: Locale }
  "typing:start": { groupId: string }
  "typing:stop": { groupId: string }
  "group:join": { groupId: string }
  "group:leave": { groupId: string }
  "message:new": { message: Message }
  "message:moderated": { messageId: string; result: ModerationResult }
  "message:removed": { messageId: string; reason: string }
  "member:online": { userId: string; userName: string }
  "member:offline": { userId: string }
  "typing:update": { userId: string; userName: string; isTyping: boolean }
  "alert:urgent": { alert: UrgentAlert }
}

// ---------------------------------------------------------------------------
// API Response Wrappers
// ---------------------------------------------------------------------------

export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string }

export interface PaginatedResponse<T> {
  data: T[]
  nextCursor: string | null
  hasMore: boolean
  total: number
}

// ---------------------------------------------------------------------------
// Facilitator Dashboard
// ---------------------------------------------------------------------------

export interface DashboardStats {
  activeGroups: number
  totalMembers: number
  onlineNow: number
  pendingAlerts: number
  flaggedMessages: number
  messagesLast24h: number
}

export interface FlaggedMessageItem {
  message: Message
  moderationResult: ModerationResult
  senderName: string
  groupName: string
}
