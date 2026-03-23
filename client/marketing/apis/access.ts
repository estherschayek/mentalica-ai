export type VerifyAccessCodeErrorCode =
  | "invalid_code"
  | "service_unavailable"
  | "connection_error"

export type VerifyAccessCodeResult =
  | { success: true }
  | { success: false; errorCode: VerifyAccessCodeErrorCode }

/**
 * Verifies the team access code against the backend.
 * On success, the backend sets an httpOnly cookie for route protection.
 */
export async function verifyAccessCode(code: string): Promise<VerifyAccessCodeResult> {
  try {
    const res = await fetch("/api/marketing/verify/access-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: code.trim() }),
      credentials: "include",
    })

    const data = await res.json()

    if (data.success) {
      return { success: true }
    }

    const errorCode: VerifyAccessCodeErrorCode =
      res.status === 503 ? "service_unavailable" : "invalid_code"
    return { success: false, errorCode }
  } catch {
    return {
      success: false,
      errorCode: "connection_error",
    }
  }
}
