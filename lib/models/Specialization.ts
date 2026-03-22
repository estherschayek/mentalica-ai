import mongoose, { Schema, model, models } from "mongoose"

const specializationSchema = new Schema(
  {
    specializationName: { type: String, required: true },
    noOfProfessionals: { type: Number, required: true },
    specId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_specializations" }
)

export const Specialization =
  models?.Specialization ?? model("Specialization", specializationSchema)

export type SpecializationDoc = mongoose.InferSchemaType<typeof specializationSchema> & {
  _id: mongoose.Types.ObjectId
}
