import nodemailer from "nodemailer"
import {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  SMTP_FROM,
  APP_PUBLIC_NAME,
  CLIENT_URL,
} from "../config"

function hasSmtp(): boolean {
  return Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS)
}

export async function sendLoginOtpEmail(to: string, code: string): Promise<void> {
  const subject = `Your ${APP_PUBLIC_NAME} login code`
  const text = `Your login code is: ${code}\n\nIt expires in 10 minutes. If you did not request this, ignore this email.\n\n${APP_PUBLIC_NAME}\n${CLIENT_URL}`

  if (!hasSmtp()) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[mail] SMTP not configured — login code for ${to}: ${code}`)
    } else {
      console.error("[mail] SMTP not configured — cannot send login code in production")
    }
    return
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })

  await transporter.sendMail({
    from: SMTP_FROM,
    to,
    subject,
    text,
  })
}
