import { runModeration } from "../moderation.ts"
import { mockGroup } from "../mock-group.ts"
import { saveMessage, getMessages, getNextSequenceNumber, type StoredMessage, type MessageDocument } from "../db.ts"
import type { Message } from "../types.ts"

export interface CreateMessageInput {
  userId: string
  groupId: string
  text: string
}

function resolveSenderName(userId: string): string {
  if (userId === "current") return "You"
  const member = mockGroup.members.find((m) => m.id === userId)
  return member?.name ?? `User ${userId}`
}

function toApiMessage(doc: Pick<MessageDocument, "id" | "groupId" | "userId" | "text" | "timestamp" | "status" | "moderationResult"> & { sequenceNumber?: number }): Message {
  return {
    id: doc.id,
    groupId: doc.groupId,
    senderId: doc.userId,
    senderName: resolveSenderName(doc.userId),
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
  const { userId, groupId, text } = input

  const moderationResult = runModeration(text)
  const isApproved = moderationResult.suggestedAction === "allow"

  const now = new Date().toISOString()
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const sequenceNumber = await getNextSequenceNumber(groupId)

  const status: Message["status"] = isApproved ? "sent" : "flagged"

  const stored: StoredMessage = {
    id,
    userId,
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
    messages: messages.map((m) => toApiMessage(m as MessageDocument & { sequenceNumber?: number })),
    nextCursor,
  }
}
