import type {
  ApiResponse,
  ChatMessageClient,
  ChatSession,
  ChatSessionSummary,
  SendChatMessageRequest,
  StartSessionRequest,
} from "@/lib/chatbot/types"
import { apiFetch } from "./client"

export async function startChatSession(
  data: StartSessionRequest
): Promise<ApiResponse<ChatSession>> {
  return apiFetch<ChatSession>("/api/chat/sessions", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export async function fetchPreviousChats(): Promise<ApiResponse<ChatSessionSummary[]>> {
  return apiFetch<ChatSessionSummary[]>("/api/chat/sessions")
}

export async function fetchChatHistory(
  sessionId: string
): Promise<ApiResponse<ChatMessageClient[]>> {
  return apiFetch<ChatMessageClient[]>(`/api/chat/sessions/${sessionId}/messages`)
}

export async function sendChatMessage(
  data: SendChatMessageRequest
): Promise<ApiResponse<ChatMessageClient>> {
  return apiFetch<ChatMessageClient>(
    `/api/chat/sessions/${data.sessionId}/messages`,
    {
      method: "POST",
      body: JSON.stringify({ text: data.text, locale: data.locale }),
    }
  )
}

export async function endChatSession(sessionId: string): Promise<ApiResponse<null>> {
  return apiFetch<null>(`/api/chat/sessions/${sessionId}/end`, {
    method: "PATCH",
  })
}
