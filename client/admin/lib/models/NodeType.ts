import mongoose, { Schema, model, models } from "mongoose"

const nodeTypeSchema = new Schema(
  {
    nodeDescription: { type: String, required: true },
    nodeTypeId: { type: String, required: true },
    lastActivityDate: { type: Date, default: Date.now },
  },
  { collection: "admin_data_node_types" }
)

export const NodeType =
  models?.NodeType ?? model("NodeType", nodeTypeSchema)

export type NodeTypeDoc = mongoose.InferSchemaType<typeof nodeTypeSchema> & {
  _id: mongoose.Types.ObjectId
}

