import mongoose, { Schema, model, models } from "mongoose"

const methodologySchema = new Schema(
  {
    methodologyName: { type: String, required: true },
    noOfPractitioners: { type: Number, required: true },
    mthId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_methodologies" }
)

export const Methodology =
  models?.Methodology ?? model("Methodology", methodologySchema)

export type MethodologyDoc = mongoose.InferSchemaType<typeof methodologySchema> & {
  _id: mongoose.Types.ObjectId
}
