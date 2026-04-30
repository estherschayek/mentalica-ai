/** Canonical phone for storage and OTP lookup: leading + and digits only. */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "")
  if (!digits) return ""
  return `+${digits}`
}

export function isValidPhoneInput(raw: string): boolean {
  const n = normalizePhone(raw)
  return n.length >= 9 && n.length <= 18
}
