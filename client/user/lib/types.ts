/**
 * Shared client types (API contracts, Prisma-aligned enums).
 * Replaces deleted `@/lib/chatbot/types`.
 */

export type Gender = "male" | "female" | "other"

/** Prisma `Locale` enum */
export type Locale = "en" | "he" | "de" | "es" | "it" | "fr" | "ar" | "ru"

export type ApiResponse<T> =
  | { success: true; data: T; error?: undefined }
  | { success: false; data: null; error?: string }

export interface RegisterRequest {
  firstName: string
  lastName: string
  nickname: string
  email: string
  phoneNumber: string
  language: string
  dateOfBirth: string
  gender: Gender
  locale: Locale
  /** JWT from POST /api/users/auth/verify-login-code when status is needs_registration */
  registrationToken: string
}

/** Result of verifying the 6-digit OTP */
export type VerifyLoginResult =
  | {
      status: "authenticated"
      userId: string
      tokens: { accessToken: string; refreshToken: string }
      user: UserPublic
    }
  | {
      status: "needs_registration"
      channel: "email" | "phone"
      email: string | null
      phone: string | null
      registrationToken: string
    }

export type SendLoginCodeData = {
  userExists: boolean
  expiresInSeconds: number
}

export interface UserPublic {
  _id: string
  firstName: string
  lastName: string
  nickname: string
  name: string
  email: string
  phoneNumber: string
  language: string
  avatar: string
  role: "participant" | "facilitator" | "admin"
  locale: Locale
  dateOfBirth: string
  yearOfBirth: number
  gender: Gender
  isOnline: boolean
  lastActive: string
  groupIds: string[]
}

/** Session payload returned with login / register / verify-code (cookie session). */
export interface Session {
  userId: string
  tokens: { accessToken: string; refreshToken: string }
  user: UserPublic
}

export interface TherapistPublic {
  _id: string
  name: string
  email: string
  avatar: string
  isOnline: boolean
}

export interface UserGroupEntry {
  groupId: string
  groupName: string
  joinedDate: string
}

export interface StartSessionRequest {
  distressType: string
  locale?: string
}

export interface ChatSession {
  _id: string
  userId: string
  facilitatorId: string
  distressType: string
  locale: string
  isActive: boolean
  startedAt: string
  endedAt?: string
  messageCount: number
  createdAt: string
  updatedAt: string
}

export interface ChatSessionSummary {
  _id: string
  date: string
  preview: string
  messageCount: number
}

export interface ChatMessageClient {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: string
}

export interface SendChatMessageRequest {
  sessionId: string
  text: string
  locale?: string
}

export interface ModerationResult {
  safe: boolean
  flags: string[]
  severity: "low" | "medium" | "high"
  confidence: number
  suggestedAction: "allow" | "block" | "warn"
  explanation: string
}
