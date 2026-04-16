// =============================================================================
// Mentalica - Socket.IO Client Service
// =============================================================================
// Singleton socket.io-client instance for real-time chatbot communication.
//
// USAGE (from React components / hooks):
//   import { getSocket, connectSocket, disconnectSocket } from "@/lib/socket"
//
// BACKEND EXPECTS:
//   - socket.io server on the Express backend (see docs/ARCHITECTURE.md)
//   - JWT auth token sent as `auth.token` during handshake
//   - Events match ClientToServerEvents / ServerToClientEvents in types.ts
// =============================================================================

import { io, type Socket } from "socket.io-client"
import type { ClientToServerEvents, ServerToClientEvents } from "./types"

type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000"

let socket: TypedSocket | null = null

/**
 * Returns the existing socket instance, or creates one if not yet connected.
 * Call connectSocket() first to establish the connection with auth.
 */
export function getSocket(): TypedSocket | null {
  return socket
}

/**
 * Connect to the WebSocket server with an auth token.
 * Safe to call multiple times – only connects once.
 */
export function connectSocket(token: string): TypedSocket {
  if (socket?.connected) return socket

  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    timeout: 10000,
  }) as TypedSocket

  socket.on("connect", () => {
    console.log("[Mentalica WS] Connected:", socket?.id)
  })

  socket.on("disconnect", (reason) => {
    console.log("[Mentalica WS] Disconnected:", reason)
  })

  socket.on("connect_error", (err) => {
    console.error("[Mentalica WS] Connection error:", err.message)
  })

  return socket
}

/**
 * Disconnect and clean up the socket instance.
 */
export function disconnectSocket(): void {
  if (socket) {
    socket.removeAllListeners()
    socket.disconnect()
    socket = null
  }
}

/**
 * Check if socket is currently connected.
 */
export function isSocketConnected(): boolean {
  return socket?.connected ?? false
}
