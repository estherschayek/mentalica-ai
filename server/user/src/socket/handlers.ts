import type { Server, Socket } from "socket.io"
import { ChatSession, ChatMessage } from "../models/mongo"
import { prisma } from "../lib/prisma"
import { chatSessionToClient } from "../serializers/chatSession"

export function setupSocketHandlers(io: Server) {
  io.on("connection", (socket: Socket) => {
    const userId = socket.data.userId as string | undefined
    console.log(`[WS] User connected: ${userId} (socket: ${socket.id})`)

    if (userId) {
      socket.join(`user:${userId}`)
    }

    socket.on("chat:startSession", async (data: { distressType: string; locale: string }) => {
      try {
        if (!userId) {
          socket.emit("chat:error", { code: "AUTH_REQUIRED", message: "Authentication required" })
          return
        }

        const user = await prisma.user.findUnique({ where: { id: userId } })
        if (!user) {
          socket.emit("chat:error", { code: "USER_NOT_FOUND", message: "User not found" })
          return
        }

        const group = await prisma.group.findFirst({
          where: { members: { some: { id: userId } } },
        })
        const facilitatorId = group?.facilitatorId ?? userId

        const session = await ChatSession.create({
          userId,
          facilitatorId,
          distressType: data.distressType,
          locale: data.locale,
          isActive: true,
          startedAt: new Date(),
          messageCount: 0,
        })

        const welcomeText = "Hello! I am here to support you. How are you feeling today?"

        const welcomeMsg = await ChatMessage.create({
          sessionId: session._id,
          userId,
          role: "bot",
          text: welcomeText,
          locale: data.locale,
          timestamp: new Date(),
        })

        socket.emit("chat:sessionStarted", {
          session: chatSessionToClient(session),
          welcomeMessage: {
            id: welcomeMsg._id.toString(),
            text: welcomeMsg.text,
            sender: "bot" as const,
            timestamp: welcomeMsg.timestamp.toISOString(),
          },
        })

        socket.join(`session:${session._id}`)
      } catch (err) {
        console.error("[WS] startSession error:", err)
        socket.emit("chat:error", { code: "START_FAILED", message: "Failed to start session" })
      }
    })

    socket.on("chat:send", async (data: { sessionId: string; text: string; locale: string }) => {
      try {
        if (!userId) {
          socket.emit("chat:error", { code: "AUTH_REQUIRED", message: "Authentication required" })
          return
        }

        const session = await ChatSession.findById(data.sessionId)
        if (!session || String(session.userId) !== userId) {
          socket.emit("chat:error", {
            sessionId: data.sessionId,
            code: "SESSION_NOT_FOUND",
            message: "Session not found",
          })
          return
        }

        await ChatMessage.create({
          sessionId: session._id,
          userId,
          role: "user",
          text: data.text,
          locale: data.locale,
          timestamp: new Date(),
        })

        socket.emit("chat:botTyping", { sessionId: data.sessionId, isTyping: true })

        await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 1500))

        const botReplyText =
          "Thank you for sharing that with me. I hear you, and I want you to know you are not alone."

        const botMsg = await ChatMessage.create({
          sessionId: session._id,
          userId,
          role: "bot",
          text: botReplyText,
          locale: data.locale,
          timestamp: new Date(),
        })

        socket.emit("chat:botTyping", { sessionId: data.sessionId, isTyping: false })
        socket.emit("chat:reply", {
          sessionId: data.sessionId,
          message: {
            id: botMsg._id.toString(),
            text: botMsg.text,
            sender: "bot" as const,
            timestamp: botMsg.timestamp.toISOString(),
          },
        })

        session.messageCount += 2
        await session.save()
      } catch (err) {
        console.error("[WS] chat:send error:", err)
        socket.emit("chat:botTyping", { sessionId: data.sessionId, isTyping: false })
        socket.emit("chat:error", {
          sessionId: data.sessionId,
          code: "SEND_FAILED",
          message: "Failed to process message",
        })
      }
    })

    socket.on("chat:typing", (data: { sessionId: string; isTyping: boolean }) => {
      socket.to(`session:${data.sessionId}`).emit("chat:botTyping", {
        sessionId: data.sessionId,
        isTyping: data.isTyping,
      })
    })

    socket.on("chat:endSession", async (data: { sessionId: string }) => {
      try {
        const session = await ChatSession.findById(data.sessionId)
        if (session && String(session.userId) === userId) {
          session.isActive = false
          session.endedAt = new Date()
          await session.save()
        }
        socket.emit("chat:sessionEnded", { sessionId: data.sessionId })
        socket.leave(`session:${data.sessionId}`)
      } catch (err) {
        console.error("[WS] endSession error:", err)
      }
    })

    socket.on("disconnect", async () => {
      console.log(`[WS] User disconnected: ${userId}`)
      if (userId) {
        await prisma.user.update({
          where: { id: userId },
          data: { isOnline: false, lastActive: new Date() },
        })
      }
    })
  })
}
