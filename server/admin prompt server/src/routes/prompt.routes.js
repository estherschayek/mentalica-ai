const express = require("express")
const promptController = require("../controllers/prompt.controller")
const asyncHandler = require("../middlewares/async-handler")

const router = express.Router()

router.get("/prompt-groups", asyncHandler(promptController.getPromptGroups))
router.post("/prompt-groups", asyncHandler(promptController.createPromptGroup))
router.patch("/prompt-groups/:groupId", asyncHandler(promptController.updatePromptGroup))
router.post(
  "/prompt-groups/:groupId/prompts",
  asyncHandler(promptController.createPrompt)
)
router.patch("/prompts/:promptId", asyncHandler(promptController.updatePrompt))

module.exports = router
