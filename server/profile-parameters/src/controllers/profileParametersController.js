const service = require("../services/profileParametersService");

async function listTargets(_req, res) {
  const data = await service.listTargets();
  res.json(data);
}

async function createTarget(req, res) {
  const { id, name, nameKey } = req.body;
  const row = await service.createTarget({ id, name, nameKey });
  res.status(201).json({ id: row.targetId, name: row.name, nameKey: row.nameKey });
}

async function deleteTarget(req, res) {
  await service.deleteTarget(req.params.id);
  res.status(204).send();
}

async function updateTarget(req, res) {
  const { name, nameKey } = req.body;
  const row = await service.updateTarget({ id: req.params.id, name, nameKey });
  res.json({ id: row.targetId, name: row.name, nameKey: row.nameKey });
}

async function createProfile(req, res) {
  const { id, name, nameKey, type } = req.body;
  const row = await service.createProfile({
    targetId: req.params.targetId,
    id,
    name,
    nameKey,
    type,
  });
  res.status(201).json({
    id: row.profileId,
    targetId: row.targetId,
    name: row.name,
    nameKey: row.nameKey,
    type: row.type,
  });
}

async function deleteProfile(req, res) {
  await service.deleteProfile(req.params.profileId);
  res.status(204).send();
}

async function createContext(req, res) {
  const { id, name, nameKey } = req.body;
  const row = await service.createContext({
    profileId: req.params.profileId,
    id,
    name,
    nameKey,
  });
  res.status(201).json({
    id: row.contextId,
    profileId: row.profileId,
    name: row.name,
    nameKey: row.nameKey,
  });
}

async function deleteContext(req, res) {
  await service.deleteContext(req.params.contextId);
  res.status(204).send();
}

async function createItem(req, res) {
  const { id, name, nameKey, score } = req.body;
  const row = await service.createItem({
    contextId: req.params.contextId,
    id,
    name,
    nameKey,
    score,
  });
  res.status(201).json({
    id: row.itemId,
    contextId: row.contextId,
    name: row.name,
    nameKey: row.nameKey,
    score: row.score,
  });
}

async function deleteItem(req, res) {
  await service.deleteItem(req.params.itemId);
  res.status(204).send();
}

async function updateItemScore(req, res) {
  const { score } = req.body;
  const row = await service.updateItemScore({
    itemId: req.params.itemId,
    score,
  });
  res.json({ id: row.itemId, score: row.score });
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
