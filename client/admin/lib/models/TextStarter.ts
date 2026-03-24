import mongoose, { Schema, model, models } from "mongoose"

const textStarterSchema = new Schema(
  {
    textNumber: { type: Number, required: true, unique: true },
    description: { type: String, required: true, default: "" },
    content: { type: String, required: true, maxlength: 1000, default: "" },
  },
  { collection: "admin_text_starter" }
)

export const TextStarter =
  models?.TextStarter ?? model("TextStarter", textStarterSchema)

export type TextStarterDoc = mongoose.InferSchemaType<typeof textStarterSchema> & {
  _id: mongoose.Types.ObjectId
}
