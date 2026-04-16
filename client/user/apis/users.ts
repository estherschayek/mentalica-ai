import type { ApiResponse, TherapistPublic, UserGroupEntry } from "@/lib/chatbot/types"
import { apiFetch } from "./client"

export async function fetchUserGroups(): Promise<ApiResponse<UserGroupEntry[]>> {
  return apiFetch<UserGroupEntry[]>("/api/users/me/groups")
}

export async function fetchTherapist(): Promise<ApiResponse<TherapistPublic>> {
  return apiFetch<TherapistPublic>("/api/users/me/therapist")
}
