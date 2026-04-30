import mongoose, { Schema, type Document, type Model } from "mongoose"
import type { MessageStatus, ModerationResult } from "./types.ts"

export interface StoredMessage {
  id: string
  userId: string
  /** Display label at send time (from user service when logged in). */
  senderName?: string
  groupId: string
  text: string
  timestamp: string
  sequenceNumber: number   // מספר סידורי בקבוצה: 1, 2, 3...
  status: MessageStatus
  moderationResult: ModerationResult
}

export interface MessageDocument extends Omit<StoredMessage, "id">, Document {
  id: string
}

/** Plain object from MessageModel.find().lean() (not a Mongoose document) */
export type MessageLean = Omit<StoredMessage, "sequenceNumber" | "senderName"> & {
  sequenceNumber?: number
  senderName?: string
}

const ModerationResultSchema = new Schema<ModerationResult>(
  {
    safe: { type: Boolean, required: true },
    flags: { type: [String], required: true },
    severity: { type: String, required: true },
    confidence: { type: Number, required: true },
    suggestedAction: { type: String, required: true },
    explanation: { type: String, required: true },
  },
  { _id: false }
)

const MessageSchema = new Schema<MessageDocument>(
  {
    id: { type: String, required: true, index: true, unique: true },
    userId: { type: String, required: true, index: true },
    senderName: { type: String, required: false },
    groupId: { type: String, required: true, index: true },
    text: { type: String, required: true },
    timestamp: { type: String, required: true },
    sequenceNumber: { type: Number, required: false, index: true },
    status: { type: String, required: true },
    moderationResult: { type: ModerationResultSchema, required: true },
  },
  {
    collection: "messages",
    timestamps: false,
  }
)

export const MessageModel: Model<MessageDocument> =
  (mongoose.models.Message as Model<MessageDocument>) ||
  mongoose.model<MessageDocument>("Message", MessageSchema)

/** Counter collection for atomic sequence number per group */
const CounterSchema = new Schema(
  { groupId: { type: String, required: true, unique: true }, seq: { type: Number, required: true, default: 0 } },
  { collection: "message_counters" }
)
const CounterModel =
  (mongoose.models.MessageCounter as Model<{ groupId: string; seq: number }>) ||
  mongoose.model<{ groupId: string; seq: number }>("MessageCounter", CounterSchema)

/** Returns next sequence number for the group (1, 2, 3...). Atomic. */
export async function getNextSequenceNumber(groupId: string): Promise<number> {
  const updated = await CounterModel.findOneAndUpdate(
    { groupId },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  ).lean()
  return (updated?.seq ?? 1) as number
}

export async function saveMessage(message: StoredMessage): Promise<MessageDocument> {
  const doc = new MessageModel(message)
  return await doc.save()
}

export async function getMessages(
  groupId: string,
  limit = 50,
  cursor?: string
): Promise<{ messages: MessageLean[]; nextCursor: string | null }> {
  const filter: Record<string, unknown> = { groupId }
  if (cursor) {
    const cursorDoc = await MessageModel.findOne({ id: cursor }).select("timestamp").lean()
    if (cursorDoc) {
      filter.timestamp = { $lt: cursorDoc.timestamp }
    }
  }
  const docs = await MessageModel.find(filter).sort({ timestamp: -1 }).limit(limit + 1).lean()
  const hasMore = docs.length > limit
  const messages = hasMore ? docs.slice(0, limit) : docs
  const nextCursor = hasMore && messages.length > 0 ? (messages[messages.length - 1] as { id: string }).id : null
  return {
    messages: messages as MessageLean[],
    nextCursor,
  }
}

