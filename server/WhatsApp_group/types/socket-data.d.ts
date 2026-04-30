import "socket.io"

declare module "socket.io" {
  interface SocketData {
    mentalicaUserId: string | null
    mentalicaDisplayName: string | null
  }
}
