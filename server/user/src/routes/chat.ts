import { Router } from "express"
import jwt from "jsonwebtoken"
import { ChatSession, ChatMessage } from "../models/mongo"
import { prisma } from "../lib/prisma"
import { JWT_SECRET } from "../config"
import { chatSessionToClient } from "../serializers/chatSession"
import { accessTokenFromRequest } from "../lib/access-token"

export const chatRouter = Router()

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

chatRouter.post("/sessions", async (req, res) => {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ success: false, error: "Not authenticated" })

    const { distressType, locale } = req.body

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) return res.status(404).json({ success: false, error: "User not found" })

    const group = await prisma.group.findFirst({
      where: { members: { some: { id: userId } } },
    })
    const facilitatorId = group?.facilitatorId ?? userId

    const session = await ChatSession.create({
      userId,
      facilitatorId,
      distressType,
      locale: locale || "en",
      isActive: true,
      startedAt: new Date(),
      messageCount: 0,
    })

    return res.json({ success: true, data: chatSessionToClient(session) })
  } catch (err) {
    console.error("[Chat] Start session error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

chatRouter.get("/sessions", async (req, res) => {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ success: false, error: "Not authenticated" })

    const sessions = await ChatSession.find({ userId })
      .sort({ startedAt: -1 })
      .lean()

    const summaries = await Promise.all(
      sessions.map(async (s) => {
        const lastMsg = await ChatMessage.findOne({ sessionId: s._id })
          .sort({ timestamp: -1 })
          .lean<{ text?: string } | null>()

        return {
          _id: String(s._id),
          date: s.startedAt.toISOString(),
          preview: lastMsg?.text?.substring(0, 120) || "",
          messageCount: s.messageCount,
        }
      })
    )

    return res.json({ success: true, data: summaries })
  } catch (err) {
    console.error("[Chat] List sessions error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

chatRouter.get("/sessions/:id/messages", async (req, res) => {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ success: false, error: "Not authenticated" })

    const session = await ChatSession.findById(req.params.id)
    if (!session || String(session.userId) !== userId) {
      return res.status(404).json({ success: false, error: "Session not found" })
    }

    const messages = await ChatMessage.find({ sessionId: req.params.id })
      .sort({ timestamp: 1 })
      .lean<
        { _id: { toString(): string }; text: string; role: string; timestamp: Date }[]
      >()

    const clientMessages = messages.map((m) => ({
      id: String(m._id),
      text: m.text,
      sender: m.role as "user" | "bot",
      timestamp: m.timestamp.toISOString(),
    }))

    return res.json({ success: true, data: clientMessages })
  } catch (err) {
    console.error("[Chat] Get messages error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

chatRouter.post("/sessions/:id/messages", async (req, res) => {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ success: false, error: "Not authenticated" })

    const session = await ChatSession.findById(req.params.id)
    if (!session || String(session.userId) !== userId) {
      return res.status(404).json({ success: false, error: "Session not found" })
    }

    const { text, locale } = req.body

    await ChatMessage.create({
      sessionId: session._id,
      userId,
      role: "user",
      text,
      locale: locale || session.locale,
      timestamp: new Date(),
    })

    const botReplyText = "Thank you for sharing. I hear you, and I am here to support you."

    const botMessage = await ChatMessage.create({
      sessionId: session._id,
      userId,
      role: "bot",
      text: botReplyText,
      locale: locale || session.locale,
      timestamp: new Date(),
    })

    session.messageCount += 2
    await session.save()

    return res.json({
      success: true,
      data: {
        id: botMessage._id.toString(),
        text: botMessage.text,
        sender: "bot" as const,
        timestamp: botMessage.timestamp.toISOString(),
      },
    })
  } catch (err) {
    console.error("[Chat] Send message error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

chatRouter.patch("/sessions/:id/end", async (req, res) => {
  try {
    const userId = getUserId(req)
    if (!userId) return res.status(401).json({ success: false, error: "Not authenticated" })

    const session = await ChatSession.findById(req.params.id)
    if (!session || String(session.userId) !== userId) {
      return res.status(404).json({ success: false, error: "Session not found" })
    }

    session.isActive = false
    session.endedAt = new Date()
    await session.save()

    return res.json({ success: true, data: null })
  } catch (err) {
    console.error("[Chat] End session error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})
