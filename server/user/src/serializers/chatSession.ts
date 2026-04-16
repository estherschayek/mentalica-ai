type ChatSessionFields = {
  _id: unknown
  userId: unknown
  facilitatorId: unknown
  distressType: string
  locale: string
  isActive: boolean
  startedAt: Date
  endedAt?: Date | null
  messageCount: number
  createdAt?: Date
  updatedAt?: Date
}

export function chatSessionToClient(session: ChatSessionFields) {
  return {
    _id: String(session._id),
    userId: String(session.userId),
    facilitatorId: String(session.facilitatorId),
    distressType: session.distressType,
    locale: session.locale,
    isActive: session.isActive,
    startedAt: session.startedAt.toISOString(),
    endedAt: session.endedAt ? session.endedAt.toISOString() : undefined,
    messageCount: session.messageCount,
    createdAt: session.createdAt?.toISOString() ?? "",
    updatedAt: session.updatedAt?.toISOString() ?? "",
  }
}
