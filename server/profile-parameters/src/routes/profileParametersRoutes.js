const { Router } = require("express");
const ctrl = require("../controllers/profileParametersController");
const { validate } = require("../middleware/validate");
const { asyncHandler } = require("../utils/asyncHandler");
const s = require("../validation/profileParameters");

const router = Router();

router.get("/targets", asyncHandler(ctrl.listTargets));

router.post(
  "/targets",
  validate({ body: s.createTargetBody }),
  asyncHandler(ctrl.createTarget)
);

router.delete(
  "/targets/:id",
  validate({ params: s.idParam }),
  asyncHandler(ctrl.deleteTarget)
);

router.patch(
  "/targets/:id",
  validate({ params: s.idParam, body: s.updateTargetBody }),
  asyncHandler(ctrl.updateTarget)
);

router.post(
  "/targets/:targetId/profiles",
  validate({ params: s.targetIdParam, body: s.createProfileBody }),
  asyncHandler(ctrl.createProfile)
);

router.delete(
  "/profiles/:profileId",
  validate({ params: s.profileIdParam }),
  asyncHandler(ctrl.deleteProfile)
);

router.post(
  "/profiles/:profileId/contexts",
  validate({ params: s.profileIdParam, body: s.createContextBody }),
  asyncHandler(ctrl.createContext)
);

router.delete(
  "/contexts/:contextId",
  validate({ params: s.contextIdParam }),
  asyncHandler(ctrl.deleteContext)
);

router.post(
  "/contexts/:contextId/items",
  validate({ params: s.contextIdParam, body: s.createItemBody }),
  asyncHandler(ctrl.createItem)
);

router.delete(
  "/items/:itemId",
  validate({ params: s.itemIdParam }),
  asyncHandler(ctrl.deleteItem)
);

router.patch(
  "/items/:itemId/score",
  validate({ params: s.itemIdParam, body: s.updateScoreBody }),
  asyncHandler(ctrl.updateItemScore)
);

module.exports = router;
