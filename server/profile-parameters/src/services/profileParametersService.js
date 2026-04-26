const crypto = require("crypto");
const { prisma } = require("../config/db");

function toTargetTree(target) {
  return {
    id: target.targetId,
    name: target.name,
    nameKey: target.nameKey ?? null,
    profiles: target.admin_profile_profiles.map((profile) => ({
      id: profile.profileId,
      name: profile.name,
      nameKey: profile.nameKey ?? null,
      type: profile.type,
      contexts: profile.admin_profile_contexts.map((context) => ({
        id: context.contextId,
        name: context.name,
        nameKey: context.nameKey ?? null,
        items: context.admin_profile_items.map((item) => ({
          id: item.itemId,
          name: item.name,
          nameKey: item.nameKey ?? null,
          score: item.score,
        })),
      })),
    })),
  };
}

const targetInclude = {
  admin_profile_profiles: {
    orderBy: { id: "asc" },
    include: {
      admin_profile_contexts: {
        orderBy: { id: "asc" },
        include: {
          admin_profile_items: {
            orderBy: { id: "asc" },
          },
        },
      },
    },
  },
};

async function listTargets() {
  const rows = await prisma.admin_profile_targets.findMany({
    orderBy: { id: "asc" },
    include: targetInclude,
  });
  return rows.map(toTargetTree);
}

async function createTarget({ id, name, nameKey }) {
  return prisma.admin_profile_targets.create({
    data: {
      targetId: id || crypto.randomUUID(),
      name: name.trim(),
      nameKey: nameKey || null,
      updatedAt: new Date(),
    },
  });
}

async function deleteTarget(targetId) {
  await prisma.admin_profile_targets.delete({
    where: { targetId },
  });
}

async function updateTarget({ id, name, nameKey }) {
  return prisma.admin_profile_targets.update({
    where: { targetId: id },
    data: {
      name: name.trim(),
      nameKey: nameKey || null,
      updatedAt: new Date(),
    },
  });
}

async function createProfile({ targetId, id, name, nameKey, type }) {
  return prisma.admin_profile_profiles.create({
    data: {
      profileId: id || crypto.randomUUID(),
      targetId,
      name: name.trim(),
      nameKey: nameKey || null,
      type,
      updatedAt: new Date(),
    },
  });
}

async function deleteProfile(profileId) {
  await prisma.admin_profile_profiles.delete({
    where: { profileId },
  });
}

async function createContext({ profileId, id, name, nameKey }) {
  return prisma.admin_profile_contexts.create({
    data: {
      contextId: id || crypto.randomUUID(),
      profileId,
      name: name.trim(),
      nameKey: nameKey || null,
      updatedAt: new Date(),
    },
  });
}

async function deleteContext(contextId) {
  await prisma.admin_profile_contexts.delete({
    where: { contextId },
  });
}

async function createItem({ contextId, id, name, nameKey, score }) {
  return prisma.admin_profile_items.create({
    data: {
      itemId: id || crypto.randomUUID(),
      contextId,
      name: name.trim(),
      nameKey: nameKey || null,
      score: Number.isFinite(Number(score)) ? Math.trunc(Number(score)) : 0,
      updatedAt: new Date(),
    },
  });
}

async function deleteItem(itemId) {
  await prisma.admin_profile_items.delete({
    where: { itemId },
  });
}

async function updateItemScore({ itemId, score }) {
  return prisma.admin_profile_items.update({
    where: { itemId },
    data: {
      score: Math.trunc(score),
      updatedAt: new Date(),
    },
  });
}

module.exports = {
  listTargets,
  createTarget,
  deleteTarget,
  updateTarget,
  createProfile,
  deleteProfile,
  createContext,
  deleteContext,
  createItem,
  deleteItem,
  updateItemScore,
};
