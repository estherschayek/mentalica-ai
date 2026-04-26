const { z } = require("zod");

const idParam = z.object({ id: z.string().min(1) });
const targetIdParam = z.object({ targetId: z.string().min(1) });
const profileIdParam = z.object({ profileId: z.string().min(1) });
const contextIdParam = z.object({ contextId: z.string().min(1) });
const itemIdParam = z.object({ itemId: z.string().min(1) });

const createTargetBody = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  nameKey: z.string().nullable().optional(),
});

const updateTargetBody = z.object({
  name: z.string().min(1),
  nameKey: z.string().nullable().optional(),
});

const createProfileBody = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  nameKey: z.string().nullable().optional(),
  type: z.enum(["personal", "group"]).default("personal"),
});

const createContextBody = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  nameKey: z.string().nullable().optional(),
});

const createItemBody = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  nameKey: z.string().nullable().optional(),
  score: z.preprocess(
    (v) => (v === undefined || v === null || v === "" ? 0 : v),
    z.coerce.number().int().min(0)
  ),
});

const updateScoreBody = z.object({
  score: z.coerce.number().int().min(0).max(10),
});

module.exports = {
  idParam,
  targetIdParam,
  profileIdParam,
  contextIdParam,
  itemIdParam,
  createTargetBody,
  updateTargetBody,
  createProfileBody,
  createContextBody,
  createItemBody,
  updateScoreBody,
};
