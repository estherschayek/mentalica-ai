import { Router } from "express"
import { createFacilitatorController } from "../controllers/facilitator.controller.ts"

export function createFacilitatorRouter() {
  const router = Router()
  const controller = createFacilitatorController()

  router.post("/api/facilitator/alerts", controller.createAlertHandler)
  router.get("/api/facilitator/alerts", controller.getAlertsHandler)
  router.patch("/api/facilitator/alerts/:alertId", controller.patchAlertHandler)
  router.get("/api/facilitator/dashboard/stats", controller.getDashboardStatsHandler)
  router.get("/api/facilitator/dashboard/flagged-messages", controller.getFlaggedMessagesHandler)

  return router
}
