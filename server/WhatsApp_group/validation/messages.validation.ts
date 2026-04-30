type ValidationOk<T> = { ok: true; data: T }
type ValidationErr = { ok: false; error: string }
type ValidationResult<T> = ValidationOk<T> | ValidationErr

/** Validated POST body before server assigns `senderName`. */
export type ValidatedPostMessageBody = {
  userId: string
  groupId: string
  text: string
  senderName?: string
}

export function validatePostMessageBody(body: unknown): ValidationResult<ValidatedPostMessageBody> {
  const b = body as Partial<ValidatedPostMessageBody>
  if (!b || typeof b !== "object") {
    return { ok: false, error: "Request body is required" }
  }
  if (!b.userId || !b.groupId || !b.text || b.text.trim().length === 0) {
    return { ok: false, error: "userId, groupId and non-empty text are required" }
  }
  const senderName =
    typeof b.senderName === "string" && b.senderName.trim().length > 0 ? b.senderName.trim() : undefined
  return {
    ok: true,
    data: {
      userId: b.userId,
      groupId: b.groupId,
      text: b.text.trim(),
      senderName,
    },
  }
}

export function validatePostGroupMessageBody(
  groupId: string,
  body: unknown
): ValidationResult<ValidatedPostMessageBody> {
  const b = body as Partial<ValidatedPostMessageBody>
  if (!b || typeof b !== "object") {
    return { ok: false, error: "Request body is required" }
  }
  if (!b.userId || !b.text || b.text.trim().length === 0) {
    return { ok: false, error: "userId and non-empty text are required" }
  }
  const senderName =
    typeof b.senderName === "string" && b.senderName.trim().length > 0 ? b.senderName.trim() : undefined
  return {
    ok: true,
    data: {
      userId: b.userId,
      groupId,
      text: b.text.trim(),
      senderName,
    },
  }
}
