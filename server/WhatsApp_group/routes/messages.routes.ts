import { Router, type RequestHandler } from "express"
import type { Server as SocketIOServer } from "socket.io"

import { createMessagesController } from "../controllers/messages.controller.ts"

type ClientToServerEvents = Record<string, any>
type ServerToClientEvents = Record<string, any>

export function createMessagesRouter(
  io: SocketIOServer<ClientToServerEvents, ServerToClientEvents>,
  cookieAuthMiddleware?: RequestHandler
) {
  const router = Router()
  const controller = createMessagesController(io)

  router.get("/api/facilitator/groups/:groupId/messages", controller.getMessagesHandler)

  const postAuth = cookieAuthMiddleware ?? ((_req, _res, next) => next())
  router.post("/api/facilitator/messages", postAuth, controller.postMessageHandler)
  router.post("/api/facilitator/groups/:groupId/messages", postAuth, controller.postGroupMessageHandler)

  return router
}
