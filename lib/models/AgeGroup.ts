import mongoose, { Schema, model, models } from "mongoose"

const ageGroupSchema = new Schema(
  {
    description: { type: String, required: true },
    fromYear: { type: Number, required: true },
    toYear: { type: Number, required: true },
    ageGroupId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_age_groups" }
)

export const AgeGroup =
  models?.AgeGroup ?? model("AgeGroup", ageGroupSchema)

export type AgeGroupDoc = mongoose.InferSchemaType<typeof ageGroupSchema> & {
  _id: mongoose.Types.ObjectId
}

