import { runModeration } from "../moderation.ts"
import { mockGroup } from "../mock-group.ts"
import {
  saveMessage,
  getMessages,
  getNextSequenceNumber,
  type StoredMessage,
  type MessageLean,
} from "../db.ts"
import type { Message } from "../types.ts"
import { fetchDisplayNamesForUserIds } from "./user-display-names.service.ts"

export interface CreateMessageInput {
  userId: string
  groupId: string
  text: string
  /** Resolved from user service when the sender is logged in. */
  senderName: string
}

export function resolveSenderName(userId: string): string {
  if (userId === "current") return "You"
  const member = mockGroup.members.find((m) => m.id === userId)
  return member?.name ?? `User ${userId.slice(0, 8)}`
}

function toApiMessage(doc: MessageLean, postgresDisplayName?: string): Message {
  const fromPg = postgresDisplayName?.trim()
  const stored = doc.senderName?.trim()
  const storedLooksLikeMockFallback = !stored || /^User [a-f0-9]{1,8}$/i.test(stored)
  const senderName =
    (!storedLooksLikeMockFallback && stored) || fromPg || resolveSenderName(doc.userId)
  return {
    id: doc.id,
    groupId: doc.groupId,
    senderId: doc.userId,
    senderName,
    text: doc.text,
    originalLocale: "en",
    translations: { en: doc.text },
    timestamp: doc.timestamp,
    sequenceNumber: doc.sequenceNumber,
    status: doc.status,
    moderationResult: doc.moderationResult,
    isOwn: false,
  }
}

export async function createAndStoreMessage(input: CreateMessageInput): Promise<{ apiMessage: Message; stored: StoredMessage }> {
  const { userId, groupId, text, senderName: senderNameInput } = input

  let senderName = senderNameInput?.trim() || ""
  if (!senderName) {
    const base = process.env.USER_SERVICE_INTERNAL_URL?.trim() || ""
    const secret = process.env.INTERNAL_SERVICE_SECRET?.trim() || ""
    if (base && secret) {
      const map = await fetchDisplayNamesForUserIds(base, secret, [userId])
      senderName = map[userId]?.trim() || ""
    }
  }

  const moderationResult = runModeration(text)
  const isApproved = moderationResult.suggestedAction === "allow"

  const now = new Date().toISOString()
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const sequenceNumber = await getNextSequenceNumber(groupId)

  const status: Message["status"] = isApproved ? "sent" : "flagged"

  const stored: StoredMessage = {
    id,
    userId,
    senderName,
    groupId,
    text,
    timestamp: now,
    sequenceNumber,
    status,
    moderationResult,
  }

  await saveMessage(stored)

  return { apiMessage: toApiMessage(stored), stored }
}

export async function getGroupMessages(groupId: string, limit = 50, cursor?: string): Promise<{ messages: Message[]; nextCursor: string | null }> {
  const { messages, nextCursor } = await getMessages(groupId, limit, cursor)

  const base = process.env.USER_SERVICE_INTERNAL_URL?.trim() || ""
  const secret = process.env.INTERNAL_SERVICE_SECRET?.trim() || ""
  let nameMap: Record<string, string> = {}
  if (base && secret && messages.length > 0) {
    const ids = [...new Set(messages.map((m) => m.userId).filter(Boolean))]
    nameMap = await fetchDisplayNamesForUserIds(base, secret, ids)
  }

  return {
    messages: messages.map((m) => toApiMessage(m, nameMap[m.userId])),
    nextCursor,
  }
}
