import type { Request, Response } from "express"
import type { Server as SocketIOServer } from "socket.io"

import {
  createAndStoreMessage,
  getGroupMessages,
  resolveSenderName,
} from "../services/messages.service.ts"
import { validatePostGroupMessageBody, validatePostMessageBody } from "../validation/messages.validation.ts"

type ClientToServerEvents = Record<string, any>
type ServerToClientEvents = Record<string, any>

export function createMessagesController(io: SocketIOServer<ClientToServerEvents, ServerToClientEvents>) {
  const getMessagesHandler = async (req: Request, res: Response) => {
    const groupId = String(req.params.groupId)
    const cursor = req.query.cursor as string | undefined
    const limit = Math.min(Number(req.query.limit) || 50, 100)

    try {
      const { messages, nextCursor } = await getGroupMessages(groupId, limit, cursor)
      return res.json({
        success: true,
        data: {
          messages,
          nextCursor,
          hasMore: nextCursor != null,
        },
      })
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Error in GET /api/facilitator/groups/:groupId/messages", error)
      return res.status(500).json({
        success: false,
        error: "Internal server error",
      })
    }
  }

  const postMessageHandler = async (req: Request, res: Response) => {
    const parsed = validatePostMessageBody(req.body)
    if (!parsed.ok) {
      return res.status(400).json({
        success: false,
        error: parsed.error,
      })
    }

    try {
      const auth = req.mentalicaUser
      const bodyUserId = parsed.data.userId
      const userId = auth?.userId ?? bodyUserId
      const clientLabel =
        auth && auth.userId === bodyUserId && parsed.data.senderName?.trim()
          ? parsed.data.senderName.trim()
          : ""
      const senderName =
        (auth && (auth.displayName || clientLabel)) ||
        resolveSenderName(userId)

      const { apiMessage } = await createAndStoreMessage({
        userId,
        groupId: parsed.data.groupId,
        text: parsed.data.text,
        senderName,
      })

      if (apiMessage.status === "sent") {
        io.to(parsed.data.groupId).emit("message:new", { message: apiMessage })
      } else {
        io.to(parsed.data.groupId).emit("message:moderated", {
          messageId: apiMessage.id,
          result: apiMessage.moderationResult!,
        })
      }

      return res.status(201).json({
        success: true,
        data: apiMessage,
      })
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Error in POST /api/facilitator/messages", error)
      return res.status(500).json({
        success: false,
        error: "Internal server error",
      })
    }
  }

  const postGroupMessageHandler = async (req: Request, res: Response) => {
    const groupId = String(req.params.groupId)
    const parsed = validatePostGroupMessageBody(groupId, req.body)
    if (!parsed.ok) {
      return res.status(400).json({
        success: false,
        error: parsed.error,
      })
    }

    try {
      const auth = req.mentalicaUser
      const bodyUserId = parsed.data.userId
      const userId = auth?.userId ?? bodyUserId
      const clientLabel =
        auth && auth.userId === bodyUserId && parsed.data.senderName?.trim()
          ? parsed.data.senderName.trim()
          : ""
      const senderName =
        (auth && (auth.displayName || clientLabel)) ||
        resolveSenderName(userId)

      const { apiMessage } = await createAndStoreMessage({
        userId,
        groupId: parsed.data.groupId,
        text: parsed.data.text,
        senderName,
      })

      if (apiMessage.status === "sent") {
        io.to(groupId).emit("message:new", { message: apiMessage })
      } else {
        io.to(groupId).emit("message:moderated", {
          messageId: apiMessage.id,
          result: apiMessage.moderationResult!,
        })
      }

      return res.status(201).json({
        success: true,
        data: apiMessage,
      })
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Error in POST /api/facilitator/groups/:groupId/messages", error)
      return res.status(500).json({
        success: false,
        error: "Internal server error",
      })
    }
  }

  return {
    getMessagesHandler,
    postMessageHandler,
    postGroupMessageHandler,
  }
}
