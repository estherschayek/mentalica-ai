import type { ApiResponse, Session, UserPublic, RegisterRequest } from "@/lib/chatbot/types"
import { apiFetch } from "./client"

/** Email OTP login: sends a 6-digit one-time code if the account exists. */
export type SendLoginCodeData =
  | { userExists: false }
  | { userExists: true; expiresInSeconds: number }

export async function sendLoginCode(
  email: string
): Promise<ApiResponse<SendLoginCodeData>> {
  return apiFetch<SendLoginCodeData>("/api/auth/send-login-code", {
    method: "POST",
    body: JSON.stringify({ email }),
  })
}

export async function verifyLoginCode(
  email: string,
  code: string
): Promise<ApiResponse<Session>> {
  return apiFetch<Session>("/api/auth/verify-login-code", {
    method: "POST",
    body: JSON.stringify({ email, code }),
  })
}

export async function login(
  email: string,
  password: string
): Promise<ApiResponse<Session>> {
  return apiFetch<Session>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  })
}

export async function logout(): Promise<ApiResponse<null>> {
  return apiFetch<null>("/api/auth/logout", { method: "POST" })
}

export async function fetchCurrentUser(): Promise<ApiResponse<UserPublic>> {
  return apiFetch<UserPublic>("/api/auth/me")
}

export async function register(data: RegisterRequest): Promise<ApiResponse<Session>> {
  return apiFetch<Session>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  })
}
