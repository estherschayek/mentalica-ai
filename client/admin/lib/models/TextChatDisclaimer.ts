import mongoose, { Schema, model, models } from "mongoose"

const textChatDisclaimerSchema = new Schema(
  {
    textNumber: { type: Number, required: true, unique: true },
    description: { type: String, required: true, default: "" },
    content: { type: String, required: true, maxlength: 1000, default: "" },
  },
  { collection: "admin_text_chat_disclaimer" }
)

export const TextChatDisclaimer =
  models?.TextChatDisclaimer ?? model("TextChatDisclaimer", textChatDisclaimerSchema)

export type TextChatDisclaimerDoc = mongoose.InferSchemaType<typeof textChatDisclaimerSchema> & {
  _id: mongoose.Types.ObjectId
}
