import type { Prompt, PromptGroup } from "@/types/prompts"

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:4000/api"

type CreateGroupInput = {
  name: string
}

type UpdateGroupInput = {
  name?: string
  isCancelled?: boolean
}

type CreatePromptInput = {
  name: string
  content: string
}

type UpdatePromptInput = {
  name?: string
  content?: string
  isCancelled?: boolean
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  })

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null)
    throw new Error(errorBody?.message || "Request failed")
  }

  return response.json() as Promise<T>
}

export function getPromptGroups() {
  return request<PromptGroup[]>("/prompt-groups")
}

export function createPromptGroup(input: CreateGroupInput) {
  return request<PromptGroup>("/prompt-groups", {
    method: "POST",
    body: JSON.stringify(input),
  })
}

export function updatePromptGroup(groupId: string, input: UpdateGroupInput) {
  return request<PromptGroup>(`/prompt-groups/${groupId}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  })
}

export function createPrompt(groupId: string, input: CreatePromptInput) {
  return request<Prompt>(`/prompt-groups/${groupId}/prompts`, {
    method: "POST",
    body: JSON.stringify(input),
  })
}

export function updatePrompt(promptId: string, input: UpdatePromptInput) {
  return request<Prompt>(`/prompts/${promptId}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  })
}
