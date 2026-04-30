import type {
  ApiResponse,
  Session,
  UserPublic,
  RegisterRequest,
  VerifyLoginResult,
  SendLoginCodeData,
} from "@/lib/types"
import { apiFetch } from "./client"
import { clearAllClientAuth } from "@/lib/current-session"

export async function sendLoginCode(params: {
  channel: "email" | "phone"
  email?: string
  phone?: string
  /** Phone login only: SMS (default) or voice call for kosher / no-SMS devices */
  phoneOtpDelivery?: "sms" | "voice"
}): Promise<ApiResponse<SendLoginCodeData>> {
  return apiFetch<SendLoginCodeData>("/api/users/auth/send-login-code", {
    method: "POST",
    body: JSON.stringify(params),
  })
}

export async function verifyLoginCode(params: {
  channel: "email" | "phone"
  email?: string
  phone?: string
  code: string
}): Promise<ApiResponse<VerifyLoginResult>> {
  return apiFetch<VerifyLoginResult>("/api/users/auth/verify-login-code", {
    method: "POST",
    body: JSON.stringify(params),
  })
}

export async function logout(): Promise<ApiResponse<null>> {
  const res = await apiFetch<null>("/api/users/auth/logout", { method: "POST" })
  clearAllClientAuth()
  return res
}

export async function fetchCurrentUser(): Promise<ApiResponse<UserPublic>> {
  return apiFetch<UserPublic>("/api/users/auth/me")
}

export async function register(data: RegisterRequest): Promise<ApiResponse<Session>> {
  return apiFetch<Session>("/api/users/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  })
}
