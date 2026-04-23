import "dotenv/config"
import express from "express"
import cors from "cors"
import http from "http"
import mongoose from "mongoose"
import { Server as SocketIOServer } from "socket.io"

import { createMessagesRouter } from "./routes/messages.routes.ts"
import { createFacilitatorRouter } from "./routes/facilitator.routes.ts"
import { registerChatSocketHandlers } from "./socket/chat.socket.ts"


type ClientToServerEvents = Record<string, any>
type ServerToClientEvents = Record<string, any>

const app = express()
const server = http.createServer(app)

const io: SocketIOServer<ClientToServerEvents, ServerToClientEvents> = new SocketIOServer(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
})

app.use(cors())
app.use(express.json())
app.use(createMessagesRouter(io))
app.use(createFacilitatorRouter())
registerChatSocketHandlers(io)

const PORT = Number(process.env.PORT) || 4000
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
    })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Failed to connect to MongoDB", error)
    process.exit(1)
  }
}

void start()

