import mongoose, { Schema, model, models } from "mongoose"

const textFaqSchema = new Schema(
  {
    textNumber: { type: Number, required: true, unique: true },
    description: { type: String, required: true, default: "" },
    content: { type: String, required: true, maxlength: 1000, default: "" },
  },
  { collection: "admin_text_faq" }
)

export const TextFaq =
  models?.TextFaq ?? model("TextFaq", textFaqSchema)

export type TextFaqDoc = mongoose.InferSchemaType<typeof textFaqSchema> & {
  _id: mongoose.Types.ObjectId
}
