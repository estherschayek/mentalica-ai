import express from "express"
import http from "http"
import { Server as SocketIOServer } from "socket.io"
import cors from "cors"
import cookieParser from "cookie-parser"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import { PORT, MONGO_URI, CLIENT_ORIGINS, JWT_SECRET } from "./config"
import { prisma } from "./lib/prisma"
import { authRouter } from "./routes/auth"
import { chatRouter } from "./routes/chat"
import { usersRouter } from "./routes/users"
import { setupSocketHandlers } from "./socket/handlers"

const app = express()
const server = http.createServer(app)

app.use(
  cors({
    origin: CLIENT_ORIGINS,
    credentials: true,
  })
)
app.use(express.json())
app.use(cookieParser())

const healthPayload = () => ({
  status: "ok" as const,
  timestamp: new Date().toISOString(),
})

app.get("/health", (_req, res) => {
  res.json(healthPayload())
})

/** Public API surface is under /api/users (nginx). Keep /health for direct container checks. */
app.get("/api/users/health", (_req, res) => {
  res.json(healthPayload())
})

app.use("/api/users/auth", authRouter)
app.use("/api/users/chat", chatRouter)
app.use("/api/users", usersRouter)

const io = new SocketIOServer(server, {
  cors: {
    origin: CLIENT_ORIGINS,
    credentials: true,
  },
  transports: ["websocket", "polling"],
})

io.use((socket, next) => {
  const token = socket.handshake.auth.token as string | undefined
  if (!token) {
    return next(new Error("Authentication required"))
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    socket.data.userId = decoded.userId
    next()
  } catch {
    next(new Error("Invalid token"))
  }
})

setupSocketHandlers(io)

async function start() {
  try {
    await prisma.$connect()
    console.log("[Mentalica] Connected to PostgreSQL (Prisma)")

    await mongoose.connect(MONGO_URI)
    console.log("[Mentalica] Connected to MongoDB (chat)")

    server.listen(PORT, () => {
      console.log(`[Mentalica] Chatbot server on port ${PORT}`)
      console.log(`[Mentalica] Socket.IO ready`)
    })
  } catch (err) {
    console.error("[Mentalica] Failed to start:", err)
    process.exit(1)
  }
}

start()

export { app, io }
