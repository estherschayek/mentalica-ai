import mongoose, { Schema, model, models } from "mongoose"

const genderSchema = new Schema(
  {
    genderName: { type: String, required: true },
    noOfUsers: { type: Number, required: true },
    genId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_genders" }
)

export const Gender =
  models?.Gender ?? model("Gender", genderSchema)

export type GenderDoc = mongoose.InferSchemaType<typeof genderSchema> & {
  _id: mongoose.Types.ObjectId
}

