const { Prisma } = require("@prisma/client")
const prisma = require("../config/prisma")

const groupInclude = {
  prompts: {
    orderBy: { position: "asc" },
  },
}

function findGroups() {
  return prisma.adminPromptGroup.findMany({
    include: groupInclude,
    orderBy: { position: "asc" },
  })
}

function findGroupById(groupId, client = prisma) {
  return client.adminPromptGroup.findUnique({
    where: { id: groupId },
    include: groupInclude,
  })
}

function createGroup(name) {
  return prisma.$transaction(
    async (tx) => {
      const lastGroup = await tx.adminPromptGroup.findFirst({
        orderBy: { position: "desc" },
      })
      const position = (lastGroup?.position || 0) + 1

      return tx.adminPromptGroup.create({
        data: {
          position,
          number: String(position),
          name,
        },
        include: groupInclude,
      })
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
  )
}

function updateGroup(groupId, data) {
  return prisma.adminPromptGroup.update({
    where: { id: groupId },
    data,
    include: groupInclude,
  })
}

function createPrompt(groupId, data) {
  return prisma.$transaction(
    async (tx) => {
      const group = await findGroupById(groupId, tx)

      if (!group) {
        return null
      }

      const lastPrompt = await tx.adminPrompt.findFirst({
        where: { groupId },
        orderBy: { position: "desc" },
      })
      const position = (lastPrompt?.position || 0) + 1
      const number = `${group.number}.${position}`

      return tx.adminPrompt.create({
        data: {
          groupId,
          position,
          number,
          contentNumber: `${number}.1`,
          name: data.name,
          content: data.content,
        },
      })
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
  )
}

function updatePrompt(promptId, data) {
  return prisma.adminPrompt.update({
    where: { id: promptId },
    data,
  })
}

module.exports = {
  findGroups,
  findGroupById,
  createGroup,
  updateGroup,
  createPrompt,
  updatePrompt,
}
