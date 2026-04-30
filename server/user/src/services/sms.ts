/**
 * SMS OTP — wire Twilio / Vonage etc. via env when ready.
 * In development the code is logged; in production log error if not configured.
 */
export async function sendLoginOtpSms(phone: string, code: string): Promise<void> {
  const provider = process.env.SMS_PROVIDER?.trim()
  if (provider === "twilio" && process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    // Placeholder: add twilio SDK when credentials exist
    console.warn("[sms] Twilio configured but SDK not wired — OTP log:", phone, code)
    return
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(`[sms] Dev — login code for ${phone}: ${code}`)
    return
  }

  console.error("[sms] SMS not configured — cannot send OTP in production for", phone)
}

/**
 * Voice call OTP (e.g. kosher phones) — Twilio REST API when SID/token/from number are set.
 * Uses TWILIO_VOICE_FROM_NUMBER or falls back to TWILIO_PHONE_NUMBER.
 */
export async function sendLoginOtpVoice(phone: string, code: string): Promise<void> {
  const sid = process.env.TWILIO_ACCOUNT_SID?.trim()
  const token = process.env.TWILIO_AUTH_TOKEN?.trim()
  const from =
    process.env.TWILIO_VOICE_FROM_NUMBER?.trim() || process.env.TWILIO_PHONE_NUMBER?.trim()

  const spaced = code.split("").join(" ")
  const appName = (process.env.APP_PUBLIC_NAME?.trim() || "Mentalica").replace(/[<>&]/g, " ")
  const twiml = `<Response><Say voice="alice">${appName} login code: ${spaced}. Again: ${spaced}.</Say></Response>`

  if (sid && token && from) {
    try {
      const auth = Buffer.from(`${sid}:${token}`).toString("base64")
      const body = new URLSearchParams({ To: phone, From: from, Twiml: twiml })
      const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Calls.json`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      })
      if (!res.ok) {
        const text = await res.text()
        console.error("[voice] Twilio call failed", res.status, text)
      }
    } catch (e) {
      console.error("[voice] Twilio request error:", e)
    }
    return
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(`[voice] Dev — login code (voice call) for ${phone}: ${code}`)
    return
  }

  console.error("[voice] Voice OTP not configured — set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_VOICE_FROM_NUMBER (or TWILIO_PHONE_NUMBER)")
}
