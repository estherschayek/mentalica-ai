import type { CreateMessageInput } from "../services/messages.service.ts"

type ValidationOk<T> = { ok: true; data: T }
type ValidationErr = { ok: false; error: string }
type ValidationResult<T> = ValidationOk<T> | ValidationErr

export function validatePostMessageBody(body: unknown): ValidationResult<CreateMessageInput> {
  const b = body as Partial<CreateMessageInput>
  if (!b || typeof b !== "object") {
    return { ok: false, error: "Request body is required" }
  }
  if (!b.userId || !b.groupId || !b.text || b.text.trim().length === 0) {
    return { ok: false, error: "userId, groupId and non-empty text are required" }
  }
  return {
    ok: true,
    data: {
      userId: b.userId,
      groupId: b.groupId,
      text: b.text.trim(),
    },
  }
}

export function validatePostGroupMessageBody(
  groupId: string,
  body: unknown
): ValidationResult<Omit<CreateMessageInput, "groupId"> & { groupId: string }> {
  const b = body as Partial<CreateMessageInput>
  if (!b || typeof b !== "object") {
    return { ok: false, error: "Request body is required" }
  }
  if (!b.userId || !b.text || b.text.trim().length === 0) {
    return { ok: false, error: "userId and non-empty text are required" }
  }
  return {
    ok: true,
    data: {
      userId: b.userId,
      groupId,
      text: b.text.trim(),
    },
  }
}
