import mongoose, { Schema } from "mongoose"

const chatSessionSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    facilitatorId: { type: String, required: true },
    distressType: { type: String, required: true },
    locale: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    startedAt: { type: Date, default: Date.now },
    endedAt: { type: Date, default: null },
    messageCount: { type: Number, default: 0 },
  },
  { timestamps: true }
)

const chatMessageSchema = new Schema(
  {
    sessionId: {
      type: Schema.Types.ObjectId,
      ref: "ChatSession",
      required: true,
      index: true,
    },
    userId: { type: String, required: true },
    role: { type: String, enum: ["user", "bot"], required: true },
    text: { type: String, required: true },
    locale: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

export const ChatSession =
  mongoose.models.ChatSession ?? mongoose.model("ChatSession", chatSessionSchema)
export const ChatMessage =
  mongoose.models.ChatMessage ?? mongoose.model("ChatMessage", chatMessageSchema)
