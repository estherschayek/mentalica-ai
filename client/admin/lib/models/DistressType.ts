import mongoose, { Schema, model, models } from "mongoose"

const distressTypeSchema = new Schema(
  {
    distressDescription: { type: String, required: true },
    distressTypeId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_distress_types" }
)

export const DistressType =
  models?.DistressType ?? model("DistressType", distressTypeSchema)

export type DistressTypeDoc = mongoose.InferSchemaType<typeof distressTypeSchema> & {
  _id: mongoose.Types.ObjectId
}

