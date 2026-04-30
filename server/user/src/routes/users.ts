import { Router } from "express"
import jwt from "jsonwebtoken"
import { prisma } from "../lib/prisma"
import { INTERNAL_SERVICE_SECRET, JWT_SECRET } from "../config"
import { userDisplayName } from "../mappers/userPublic"
import { accessTokenFromRequest } from "../lib/access-token"

export const usersRouter = Router()

const INTERNAL_HEADER = "x-mentalica-internal"

/**
 * GET /api/users/internal/display-names?ids=cuid1,cuid2
 * Service-to-service: map Prisma user ids → display name (for chat messages stored in Mongo).
 */
usersRouter.get("/internal/display-names", async (req, res) => {
  try {
    if (!INTERNAL_SERVICE_SECRET || req.header(INTERNAL_HEADER) !== INTERNAL_SERVICE_SECRET) {
      return res.status(403).json({ success: false, error: "Forbidden" })
    }
    const raw = req.query.ids
    const ids =
      typeof raw === "string"
        ? raw
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 200)
        : []
    if (ids.length === 0) {
      return res.json({ success: true, data: {} as Record<string, string> })
    }

    const users = await prisma.user.findMany({
      where: { id: { in: ids } },
      select: { id: true, firstName: true, lastName: true, nickname: true },
    })

    const data: Record<string, string> = {}
    for (const u of users) {
      data[u.id] = userDisplayName(u)
    }
    return res.json({ success: true, data })
  } catch (err) {
    console.error("[Users] internal display-names error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

function getUserId(req: import("express").Request): string | null {
  try {
    const token = accessTokenFromRequest(req)
    if (!token) return null
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    return decoded.userId
  } catch {
    return null
  }
}

usersRouter.get("/me/groups", async (req, res) => {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ success: false, error: "Not authenticated" })

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { groups: true },
    })
    if (!user) return res.status(404).json({ success: false, error: "User not found" })

    const entries = user.groups.map((g) => ({
      groupId: g.id,
      groupName: g.name,
      joinedDate: g.createdAt.toISOString(),
    }))

    return res.json({ success: true, data: entries })
  } catch (err) {
    console.error("[Users] Groups error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

usersRouter.get("/me/therapist", async (req, res) => {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ success: false, error: "Not authenticated" })

    const group = await prisma.group.findFirst({
      where: { members: { some: { id: userId } } },
    })
    if (!group) {
      return res.status(404).json({ success: false, error: "No group assigned" })
    }

    const therapist = await prisma.user.findUnique({
      where: { id: group.facilitatorId },
    })
    if (!therapist) {
      return res.status(404).json({ success: false, error: "Therapist not found" })
    }

    return res.json({
      success: true,
      data: {
        _id: therapist.id,
        name: userDisplayName(therapist),
        email: therapist.email,
        avatar: therapist.avatar || "",
        isOnline: therapist.isOnline,
      },
    })
  } catch (err) {
    console.error("[Users] Therapist error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})
