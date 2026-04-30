import "dotenv/config"

export const PORT = Number(process.env.PORT) || 4000
export const MONGO_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/mentalica_chat"

/** Comma-separated browser origins allowed for CORS (cookies). First entry is used in emails/links. */
const clientUrlRaw =
  process.env.CLIENT_URL ||
  "http://localhost:3000,http://localhost:3001"
export const CLIENT_ORIGINS = clientUrlRaw
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean)
export const CLIENT_URL = CLIENT_ORIGINS[0] || "http://localhost:3000"
export const JWT_SECRET = process.env.JWT_SECRET || "CHANGE_ME_IN_PRODUCTION"

/** Shared secret for server-to-server calls (e.g. WhatsApp → resolve display names from Postgres). */
export const INTERNAL_SERVICE_SECRET = process.env.INTERNAL_SERVICE_SECRET?.trim() || ""

/** SMTP for login OTP emails. If unset, code is logged in non-production only. */
export const SMTP_HOST = process.env.SMTP_HOST || ""
export const SMTP_PORT = Number(process.env.SMTP_PORT) || 587
export const SMTP_USER = process.env.SMTP_USER || ""
export const SMTP_PASS = process.env.SMTP_PASS || ""
export const SMTP_FROM = process.env.SMTP_FROM || "Mentalica <noreply@localhost>"
export const APP_PUBLIC_NAME = process.env.APP_PUBLIC_NAME || "Mentalica"
