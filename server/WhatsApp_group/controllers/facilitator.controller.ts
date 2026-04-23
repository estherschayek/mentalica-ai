import type { Request, Response } from "express"
import {
  createUrgentAlert,
  getAlerts,
  getDashboardStats,
  getFlaggedMessages,
  updateAlert,
} from "../services/facilitator.service.ts"
import { validateCreateAlertBody, validatePatchAlertBody } from "../validation/facilitator.validation.ts"

export function createFacilitatorController() {
  const createAlertHandler = async (req: Request, res: Response) => {
    const parsed = validateCreateAlertBody(req.body)
    if (!parsed.ok) {
      return res.status(400).json({
        success: false,
        error: parsed.error,
      })
    }
    const alert = await createUrgentAlert(parsed.data.groupId, parsed.data.message)
    return res.status(201).json({ success: true, data: alert })
  }

  const getAlertsHandler = async (req: Request, res: Response) => {
    const groupId = req.query.groupId as string | undefined
    const status = req.query.status as string | undefined
    const data = await getAlerts(groupId, status)
    return res.json({ success: true, data })
  }

  const patchAlertHandler = async (req: Request, res: Response) => {
    const alertId = String(req.params.alertId)
    const parsed = validatePatchAlertBody(req.body)
    if (!parsed.ok) {
      return res.status(400).json({
        success: false,
        error: parsed.error,
      })
    }
    const updated = await updateAlert(alertId, { status: parsed.data.status, notes: parsed.data.notes })
    if (!updated) {
      return res.status(404).json({
        success: false,
        error: "Alert not found",
      })
    }
    return res.json({ success: true, data: updated })
  }

  const getDashboardStatsHandler = async (_req: Request, res: Response) => {
    const data = await getDashboardStats()
    return res.json({ success: true, data })
  }

  const getFlaggedMessagesHandler = async (_req: Request, res: Response) => {
    const data = await getFlaggedMessages()
    return res.json({ success: true, data })
  }

  return {
    createAlertHandler,
    getAlertsHandler,
    patchAlertHandler,
    getDashboardStatsHandler,
    getFlaggedMessagesHandler,
  }
}
