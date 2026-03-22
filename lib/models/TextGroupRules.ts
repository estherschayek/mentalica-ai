import mongoose, { Schema, model, models } from "mongoose"

const textGroupRulesSchema = new Schema(
  {
    textNumber: { type: Number, required: true, unique: true },
    description: { type: String, required: true, default: "" },
    content: { type: String, required: true, maxlength: 1000, default: "" },
  },
  { collection: "admin_text_group_rules" }
)

export const TextGroupRules =
  models?.TextGroupRules ?? model("TextGroupRules", textGroupRulesSchema)

export type TextGroupRulesDoc = mongoose.InferSchemaType<typeof textGroupRulesSchema> & {
  _id: mongoose.Types.ObjectId
}
