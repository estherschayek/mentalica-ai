import mongoose, { Schema, model, models } from "mongoose"

const organizationSchema = new Schema(
  {
    organizationDescription: { type: String, required: true },
    noOfUsers: { type: Number, required: true },
    orgId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_organizations" }
)

export const Organization =
  models?.Organization ?? model("Organization", organizationSchema)

export type OrganizationDoc = mongoose.InferSchemaType<typeof organizationSchema> & {
  _id: mongoose.Types.ObjectId
}
