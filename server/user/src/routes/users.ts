import { Router } from "express"
import jwt from "jsonwebtoken"
import { prisma } from "../lib/prisma"
import { JWT_SECRET } from "../config"
import { userDisplayName } from "../mappers/userPublic"
import { accessTokenFromRequest } from "../lib/access-token"

export const usersRouter = Router()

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
