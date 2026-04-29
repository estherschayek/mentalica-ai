import { Router } from "express"
import type { Server as SocketIOServer } from "socket.io"

import { createMessagesController } from "../controllers/messages.controller.ts"

type ClientToServerEvents = Record<string, any>
type ServerToClientEvents = Record<string, any>

export function createMessagesRouter(io: SocketIOServer<ClientToServerEvents, ServerToClientEvents>) {
  const router = Router()
  const controller = createMessagesController(io)

  router.get("/api/facilitator/groups/:groupId/messages", controller.getMessagesHandler)
  router.post("/api/facilitator/messages", controller.postMessageHandler)
  router.post("/api/facilitator/groups/:groupId/messages", controller.postGroupMessageHandler)

  return router
}
