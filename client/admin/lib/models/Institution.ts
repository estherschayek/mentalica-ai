import mongoose, { Schema, model, models } from "mongoose"

const institutionSchema = new Schema(
  {
    institutionName: { type: String, required: true },
    noOfTherapists: { type: Number, required: true },
    instId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_institutions" }
)

export const Institution =
  models?.Institution ?? model("Institution", institutionSchema)

export type InstitutionDoc = mongoose.InferSchemaType<typeof institutionSchema> & {
  _id: mongoose.Types.ObjectId
}
