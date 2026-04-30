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

function toApiMessage(doc: MessageLean): Message {
  return {
    id: doc.id,
    groupId: doc.groupId,
    senderId: doc.userId,
    senderName: doc.senderName?.trim() ? doc.senderName : resolveSenderName(doc.userId),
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
  const { userId, groupId, text, senderName } = input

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
  return {
    messages: messages.map((m) => toApiMessage(m)),
    nextCursor,
  }
}
