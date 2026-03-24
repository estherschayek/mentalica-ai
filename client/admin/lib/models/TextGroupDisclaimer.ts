import mongoose, { Schema, model, models } from "mongoose"

const textGroupDisclaimerSchema = new Schema(
  {
    textNumber: { type: Number, required: true, unique: true },
    description: { type: String, required: true, default: "" },
    content: { type: String, required: true, maxlength: 1000, default: "" },
  },
  { collection: "admin_text_group_disclaimer" }
)

export const TextGroupDisclaimer =
  models?.TextGroupDisclaimer ?? model("TextGroupDisclaimer", textGroupDisclaimerSchema)

export type TextGroupDisclaimerDoc = mongoose.InferSchemaType<typeof textGroupDisclaimerSchema> & {
  _id: mongoose.Types.ObjectId
}
