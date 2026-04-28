const promptService = require("../services/prompt.service")
const {
  createGroupSchema,
  updateGroupSchema,
  createPromptSchema,
  updatePromptSchema,
  validate,
} = require("../validators/prompt.validators")

async function getPromptGroups(req, res) {
  const groups = await promptService.getPromptGroups()
  res.json(groups)
}

async function createPromptGroup(req, res) {
  const data = validate(createGroupSchema, req.body)
  const group = await promptService.createPromptGroup(data)
  res.status(201).json(group)
}

async function updatePromptGroup(req, res) {
  const data = validate(updateGroupSchema, req.body)
  const group = await promptService.updatePromptGroup(req.params.groupId, data)
  res.json(group)
}

async function createPrompt(req, res) {
  const data = validate(createPromptSchema, req.body)
  const prompt = await promptService.createPrompt(req.params.groupId, data)
  res.status(201).json(prompt)
}

async function updatePrompt(req, res) {
  const data = validate(updatePromptSchema, req.body)
  const prompt = await promptService.updatePrompt(req.params.promptId, data)
  res.json(prompt)
}

module.exports = {
  getPromptGroups,
  createPromptGroup,
  updatePromptGroup,
  createPrompt,
  updatePrompt,
}
