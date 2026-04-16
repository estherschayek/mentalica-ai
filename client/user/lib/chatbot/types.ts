// =============================================================================
// Mentalica - Shared TypeScript Types
// =============================================================================
// These types are shared between frontend (Next.js) and backend (Express).
// Copy this file to your Express project to ensure type consistency.
//
// DB: PostgreSQL (users/groups) + MongoDB (chat)   |   Real-time: WebSockets (socket.io)
// API server: server/chatbot
// =============================================================================

import type { Locale } from "./i18n"

// ---------------------------------------------------------------------------
// MongoDB Document Base
// ---------------------------------------------------------------------------

/** All MongoDB documents include _id as a string (ObjectId.toString()) */
export interface MongoDocument {
  _id: string
  createdAt: string       // ISO datetime – set by Mongoose timestamps
  updatedAt: string       // ISO datetime – set by Mongoose timestamps
}

// ---------------------------------------------------------------------------
// User & Auth
// ---------------------------------------------------------------------------

export type UserRole = "participant" | "facilitator" | "admin"
export type Gender = "male" | "female" | "other"

export interface UserProfile extends MongoDocument {
  firstName: string
  lastName: string
  nickname: string
  email: string
  passwordHash: string    // bcrypt – never sent to client
  phoneNumber: string
  language: string
  avatar: string
  role: UserRole
  locale: Locale
  dateOfBirth: string    // ISO datetime
  gender: Gender
  isOnline: boolean
  lastActive: string      // ISO datetime
  groupIds: string[]
}

/** Safe subset sent to the client (no password) */
export interface UserPublic {
  _id: string
  firstName: string
  lastName: string
  nickname: string
  /** Display: full name or nickname */
  name: string
  email: string
  phoneNumber: string
  language: string
  avatar: string
  role: UserRole
  locale: Locale
  dateOfBirth: string
  yearOfBirth: number
  gender: Gender
  isOnline: boolean
  lastActive: string
  groupIds: string[]
}

export interface AuthCredentials {
  email: string
  password: string
}

export interface AuthTokens {
  accessToken: string     // JWT – short lived (15 min)
  refreshToken: string    // JWT – long lived (7 days)
}

export interface Session {
  userId: string
  tokens: AuthTokens
  user: UserPublic
}

// ---------------------------------------------------------------------------
// Therapist (Facilitator)
// ---------------------------------------------------------------------------

export interface TherapistPublic {
  _id: string
  name: string
  email: string
  avatar: string
  isOnline: boolean
}

// ---------------------------------------------------------------------------
// Group
// ---------------------------------------------------------------------------

export interface Group extends MongoDocument {
  name: string
  description: string
  facilitatorId: string   // ObjectId ref to User
  distressType: string    // e.g. "anxiety", "depression", "grief"
  ageGroup: string        // e.g. "18-25", "26-35", "36-50", "50+"
  genderFilter: Gender | "all"
  maxMembers: number
  isActive: boolean
  tags: string[]
  memberIds: string[]     // ObjectId refs to User
}

export interface GroupWithDetails extends Group {
  facilitator: TherapistPublic
  members: UserPublic[]
  onlineCount: number
}

export interface UserGroupEntry {
  groupId: string
  groupName: string
  joinedDate: string      // ISO date
}

// ---------------------------------------------------------------------------
// Chat Messages (Chatbot 1:1)
// ---------------------------------------------------------------------------

export interface ChatMessage extends MongoDocument {
  sessionId: string       // ObjectId ref to ChatSession
  userId: string          // ObjectId ref to User
  role: "user" | "bot"
  text: string
  locale: Locale          // Language the message was sent/generated in
  timestamp: string       // ISO datetime
}

/** Lightweight shape used in frontend state */
export interface ChatMessageClient {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: string
}

// ---------------------------------------------------------------------------
// Chat Session
// ---------------------------------------------------------------------------

export interface ChatSession extends MongoDocument {
  userId: string          // ObjectId ref to User
  facilitatorId: string   // ObjectId ref to therapist User
  distressType: string
  locale: Locale
  isActive: boolean
  startedAt: string       // ISO datetime
  endedAt?: string        // ISO datetime – set when session closed
  messageCount: number
}

/** Previous chat summary shown in sidebar */
export interface ChatSessionSummary {
  _id: string
  date: string            // startedAt ISO
  preview: string         // first ~100 chars of last message
  messageCount: number
}

// ---------------------------------------------------------------------------
// Chat Router
// ---------------------------------------------------------------------------

/** Input to the chat router that selects the right bot personality/config */
export interface ChatRouterInput {
  userId: string
  distressType: string
  ageGroup: string
  gender: Gender
  locale: Locale
  messageHistory: { role: "user" | "bot"; text: string }[]
  currentMessage: string
}

/** Output from the chat router */
export interface ChatRouterOutput {
  reply: string
  routedTo: string        // Which bot config/persona was selected
  confidence: number      // 0-1 confidence score
  flags: ModerationFlag[] // Any safety flags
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
  confidence: number       // 0-1
  suggestedAction: "allow" | "flag_for_review" | "block" | "alert_facilitator"
  explanation: string
}

// ---------------------------------------------------------------------------
// WebSocket Events (socket.io)
// ---------------------------------------------------------------------------

/** Events the CLIENT sends to the SERVER */
export interface ClientToServerEvents {
  "chat:send": (data: {
    sessionId: string
    text: string
    locale: Locale
  }) => void
  "chat:typing": (data: { sessionId: string; isTyping: boolean }) => void
  "chat:startSession": (data: {
    distressType: string
    locale: Locale
  }) => void
  "chat:endSession": (data: { sessionId: string }) => void
}

/** Events the SERVER sends to the CLIENT */
export interface ServerToClientEvents {
  "chat:reply": (data: {
    sessionId: string
    message: ChatMessageClient
  }) => void
  "chat:botTyping": (data: {
    sessionId: string
    isTyping: boolean
  }) => void
  "chat:sessionStarted": (data: {
    session: ChatSession
    welcomeMessage: ChatMessageClient
  }) => void
  "chat:sessionEnded": (data: { sessionId: string }) => void
  "chat:error": (data: {
    sessionId?: string
    code: string
    message: string
  }) => void
  "chat:moderation": (data: {
    sessionId: string
    messageId: string
    result: ModerationResult
  }) => void
  "therapist:statusChange": (data: {
    therapistId: string
    isOnline: boolean
  }) => void
}

// ---------------------------------------------------------------------------
// API Response Wrappers
// ---------------------------------------------------------------------------

export interface ApiResponse<T> {
  data: T
  success: boolean
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  nextCursor: string | null
  hasMore: boolean
  total: number
}

// ---------------------------------------------------------------------------
// API Request Bodies
// ---------------------------------------------------------------------------

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  nickname: string
  email: string
  password: string
  phoneNumber: string
  /** Stored on user as free text (e.g. UI language code). */
  language: string
  dateOfBirth: string // ISO date or datetime
  gender: Gender
  /** Prisma `Locale`; optional — server defaults to `en`. */
  locale?: Locale
}

export interface SendChatMessageRequest {
  sessionId: string
  text: string
  locale: Locale
}

export interface StartSessionRequest {
  distressType: string
  locale: Locale
}
