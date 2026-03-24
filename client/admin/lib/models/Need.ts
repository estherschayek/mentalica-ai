import mongoose, { Schema, model, models } from "mongoose"

const needSchema = new Schema(
  {
    needDescription: { type: String, required: true },
    needId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_needs" }
)

export const Need =
  models?.Need ?? model("Need", needSchema)

export type NeedDoc = mongoose.InferSchemaType<typeof needSchema> & {
  _id: mongoose.Types.ObjectId
}

