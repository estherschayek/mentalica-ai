const { Prisma } = require("@prisma/client")
const promptRepository = require("../repositories/prompt.repository")
const { AppError } = require("../middlewares/error-handler")

function toPromptDto(prompt) {
  return {
    id: prompt.id,
    number: prompt.number,
    name: prompt.name,
    content: prompt.content,
    contentNumber: prompt.contentNumber,
    isCancelled: prompt.isCancelled,
  }
}

function toGroupDto(group) {
  return {
    id: group.id,
    number: group.number,
    name: group.name,
    isCancelled: group.isCancelled,
    prompts: group.prompts.map(toPromptDto),
  }
}

function normalizePrismaError(error) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025") {
      throw new AppError("Item not found", 404)
    }

    if (error.code === "P2002") {
      throw new AppError("A numbering conflict occurred. Please try again.", 409)
    }
  }

  throw error
}

async function getPromptGroups() {
  const groups = await promptRepository.findGroups()
  return groups.map(toGroupDto)
}

async function createPromptGroup(data) {
  try {
    const group = await promptRepository.createGroup(data.name)
    return toGroupDto(group)
  } catch (error) {
    normalizePrismaError(error)
  }
}

async function updatePromptGroup(groupId, data) {
  try {
    const group = await promptRepository.updateGroup(groupId, data)
    return toGroupDto(group)
  } catch (error) {
    normalizePrismaError(error)
  }
}

async function createPrompt(groupId, data) {
  try {
    const prompt = await promptRepository.createPrompt(groupId, data)

    if (!prompt) {
      throw new AppError("Prompt group not found", 404)
    }

    return toPromptDto(prompt)
  } catch (error) {
    normalizePrismaError(error)
  }
}

async function updatePrompt(promptId, data) {
  try {
    const prompt = await promptRepository.updatePrompt(promptId, data)
    return toPromptDto(prompt)
  } catch (error) {
    normalizePrismaError(error)
  }
}

module.exports = {
  getPromptGroups,
  createPromptGroup,
  updatePromptGroup,
  createPrompt,
  updatePrompt,
}
