import mongoose, { Schema, model, models } from "mongoose"

const emotionSchema = new Schema(
  {
    emotionDescription: { type: String, required: true },
    emotionId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_emotions" }
)

export const Emotion =
  models?.Emotion ?? model("Emotion", emotionSchema)

export type EmotionDoc = mongoose.InferSchemaType<typeof emotionSchema> & {
  _id: mongoose.Types.ObjectId
}

