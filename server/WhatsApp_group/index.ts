/// <reference path="./types/socket-data.d.ts" />
import "dotenv/config"
import express from "express"
import cors from "cors"
import http from "http"
import mongoose from "mongoose"
import { Server as SocketIOServer } from "socket.io"

import { createMessagesRouter } from "./routes/messages.routes.ts"
import { createFacilitatorRouter } from "./routes/facilitator.routes.ts"
import { registerChatSocketHandlers } from "./socket/chat.socket.ts"
import { createExpressCookieAuthMiddleware } from "./middleware/express-auth.ts"
import { resolveUserFromRequest } from "./lib/cookie-auth.ts"

type ClientToServerEvents = Record<string, any>
type ServerToClientEvents = Record<string, any>

const JWT_SECRET = process.env.JWT_SECRET || ""
const USER_SERVICE_INTERNAL_URL =
  process.env.USER_SERVICE_INTERNAL_URL?.trim() || "http://localhost:4004"

if (!JWT_SECRET) {
  // eslint-disable-next-line no-console
  console.warn(
    "[WhatsApp server] JWT_SECRET is empty — set the same value as server/user for cookie auth."
  )
}

const app = express()
const server = http.createServer(app)

const io: SocketIOServer<ClientToServerEvents, ServerToClientEvents> = new SocketIOServer(server, {
  cors: {
    origin: true,
    methods: ["GET", "POST"],
    credentials: true,
  },
})

io.use(async (socket, next) => {
  try {
    const cookieHeader = socket.handshake.headers.cookie
    const authToken = socket.handshake.auth?.token as string | undefined
    const authorization =
      authToken && typeof authToken === "string" && authToken.length > 0
        ? `Bearer ${authToken}`
        : undefined
    const user = await resolveUserFromRequest(
      cookieHeader,
      authorization,
      JWT_SECRET,
      USER_SERVICE_INTERNAL_URL
    )
    socket.data.mentalicaUserId = user?.userId ?? null
    socket.data.mentalicaDisplayName = user?.displayName ?? null
  } catch {
    socket.data.mentalicaUserId = null
    socket.data.mentalicaDisplayName = null
  }
  next()
})

app.use(
  cors({
    origin: true,
    credentials: true,
  })
)
app.use(express.json())

const cookieAuth = createExpressCookieAuthMiddleware({
  jwtSecret: JWT_SECRET,
  userServiceBase: USER_SERVICE_INTERNAL_URL,
})

app.use(createMessagesRouter(io, cookieAuth))
app.use(createFacilitatorRouter())

registerChatSocketHandlers(io)

const PORT = Number(process.env.PORT) || 4002
const MONGODB_URI = process.env.MONGODB_URI as string

if (!MONGODB_URI) {
  // eslint-disable-next-line no-console
  console.error("Missing MONGODB_URI in environment variables.")
  process.exit(1)
}

async function start() {
  try {
    // eslint-disable-next-line no-console
    console.log("MONGODB_URI from env:", process.env.MONGODB_URI)
    await mongoose.connect(MONGODB_URI)
    // eslint-disable-next-line no-console
    console.log("Connected to MongoDB")

    server.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Chat server listening on http://localhost:${PORT}`)
      // eslint-disable-next-line no-console
      console.log(`User service (internal): ${USER_SERVICE_INTERNAL_URL}`)
    })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Failed to connect to MongoDB", error)
    process.exit(1)
  }
}

void start()
