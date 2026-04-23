type ValidationOk<T> = { ok: true; data: T }
type ValidationErr = { ok: false; error: string }
type ValidationResult<T> = ValidationOk<T> | ValidationErr

export function validateCreateAlertBody(body: unknown): ValidationResult<{ groupId: string; message: string }> {
  const b = body as { groupId?: string; message?: string }
  if (!b || typeof b !== "object") {
    return { ok: false, error: "Request body is required" }
  }
  if (!b.groupId || !b.message || b.message.trim().length === 0) {
    return { ok: false, error: "groupId and non-empty message are required" }
  }
  return {
    ok: true,
    data: {
      groupId: b.groupId,
      message: b.message.trim(),
    },
  }
}

export function validatePatchAlertBody(body: unknown): ValidationResult<{ status: string; notes?: string }> {
  const b = body as { status?: string; notes?: string }
  if (!b || typeof b !== "object") {
    return { ok: false, error: "Request body is required" }
  }
  if (!b.status || b.status.trim().length === 0) {
    return { ok: false, error: "status is required" }
  }
  return {
    ok: true,
    data: {
      status: b.status,
      notes: b.notes,
    },
  }
}
