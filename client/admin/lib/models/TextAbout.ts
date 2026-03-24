import mongoose, { Schema, model, models } from "mongoose"

const textAboutSchema = new Schema(
  {
    textNumber: { type: Number, required: true, unique: true },
    description: { type: String, required: true, default: "" },
    content: { type: String, required: true, maxlength: 1000, default: "" },
  },
  { collection: "admin_text_about" }
)

export const TextAbout =
  models?.TextAbout ?? model("TextAbout", textAboutSchema)

export type TextAboutDoc = mongoose.InferSchemaType<typeof textAboutSchema> & {
  _id: mongoose.Types.ObjectId
}
