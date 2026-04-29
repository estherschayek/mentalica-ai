import type { Server as SocketIOServer } from "socket.io"

type ClientToServerEvents = Record<string, any>
type ServerToClientEvents = Record<string, any>

export function registerChatSocketHandlers(io: SocketIOServer<ClientToServerEvents, ServerToClientEvents>) {
  io.on("connection", (socket) => {
    socket.on("group:join", ({ groupId }: { groupId: string }) => {
      socket.join(groupId)
    })

    socket.on("group:leave", ({ groupId }: { groupId: string }) => {
      socket.leave(groupId)
    })

    socket.on("typing:start", ({ groupId }: { groupId: string }) => {
      socket.to(groupId).emit("typing:update", {
        userId: socket.id,
        userName: "Unknown",
        isTyping: true,
      })
    })

    socket.on("typing:stop", ({ groupId }: { groupId: string }) => {
      socket.to(groupId).emit("typing:update", {
        userId: socket.id,
        userName: "Unknown",
        isTyping: false,
      })
    })
  })
}
