const { z } = require("zod")
const { AppError } = require("../middlewares/error-handler")

const createGroupSchema = z.object({
  name: z.string().trim().min(1, "Group name is required").max(255),
})

const updateGroupSchema = z
  .object({
    name: z.string().trim().min(1).max(255).optional(),
    isCancelled: z.boolean().optional(),
  })
  .refine((data) => data.name !== undefined || data.isCancelled !== undefined, {
    message: "At least one field is required",
  })

const createPromptSchema = z.object({
  name: z.string().trim().min(1, "Prompt name is required").max(255),
  content: z.string().trim().min(1, "Prompt content is required"),
})

const updatePromptSchema = z
  .object({
    name: z.string().trim().min(1).max(255).optional(),
    content: z.string().trim().min(1).optional(),
    isCancelled: z.boolean().optional(),
  })
  .refine(
    (data) =>
      data.name !== undefined ||
      data.content !== undefined ||
      data.isCancelled !== undefined,
    { message: "At least one field is required" }
  )

function validate(schema, data) {
  const result = schema.safeParse(data)

  if (!result.success) {
    throw new AppError("Invalid request data", 400, result.error.flatten())
  }

  return result.data
}

module.exports = {
  createGroupSchema,
  updateGroupSchema,
  createPromptSchema,
  updatePromptSchema,
  validate,
}
