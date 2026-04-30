import crypto from "crypto"
import { Router } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import type { Gender, Locale, Prisma } from "@prisma/client"
import { prisma } from "../lib/prisma"
import { OtpChannelEnum, type OtpChannel } from "../lib/otp-channel"
import { JWT_SECRET } from "../config"
import { toUserPublic, type UserWithGroups } from "../mappers/userPublic"
import { sendLoginOtpEmail } from "../services/mail"
import { sendLoginOtpSms, sendLoginOtpVoice } from "../services/sms"
import { normalizePhone, isValidPhoneInput } from "../lib/phone"
import { accessTokenFromRequest } from "../lib/access-token"

export const authRouter = Router()

const OTP_BCRYPT_ROUNDS = 8
const OTP_EXPIRY_MS = 10 * 60 * 1000
const SEND_CODE_COOLDOWN_MS = 60 * 1000
const REGISTER_CHALLENGE_EXPIRY = "15m"

const lastLoginCodeSentAt = new Map<string, number>()

const userInclude = { groups: { select: { id: true } } } as const

function randomSixDigitCode(): string {
  return String(crypto.randomInt(0, 1_000_000)).padStart(6, "0")
}

const ACCESS_TOKEN_EXPIRY = "15m"
const REFRESH_TOKEN_EXPIRY = "7d"

function generateTokens(userId: string) {
  const accessToken = jwt.sign({ userId }, JWT_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRY })
  const refreshToken = jwt.sign({ userId, type: "refresh" }, JWT_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRY,
  })
  return { accessToken, refreshToken }
}

const COOKIE_BASE = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  ...(process.env.COOKIE_DOMAIN ? { domain: process.env.COOKIE_DOMAIN } : {}),
}

function setTokenCookies(
  res: import("express").Response,
  tokens: { accessToken: string; refreshToken: string }
) {
  res.cookie("accessToken", tokens.accessToken, {
    ...COOKIE_BASE,
    maxAge: 15 * 60 * 1000,
  })
  res.cookie("refreshToken", tokens.refreshToken, {
    ...COOKIE_BASE,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
}

function cooldownKey(channel: OtpChannel, target: string): string {
  return `${channel}:${target}`
}

async function findUserByOtpTarget(channel: OtpChannel, target: string) {
  if (channel === OtpChannelEnum.email) {
    return prisma.user.findUnique({
      where: { email: target },
      include: userInclude,
    })
  }
  return prisma.user.findFirst({
    where: { phoneNumber: target },
    include: userInclude,
  })
}

type RegisterChallengePayload = {
  purpose: "register"
  channel: "email" | "phone"
  email?: string
  phone?: string
}

function signRegistrationChallenge(payload: Omit<RegisterChallengePayload, "purpose">): string {
  const body: RegisterChallengePayload = { purpose: "register", ...payload }
  return jwt.sign(body, JWT_SECRET, { expiresIn: REGISTER_CHALLENGE_EXPIRY })
}

function verifyRegistrationChallenge(token: string): RegisterChallengePayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as RegisterChallengePayload
    if (decoded.purpose !== "register") return null
    return decoded
  } catch {
    return null
  }
}

/**
 * POST /api/users/auth/send-login-code
 * Body: { channel: "email" | "phone", email?: string, phone?: string, phoneOtpDelivery?: "sms" | "voice" }
 * Sends OTP to existing or new contact (proves ownership before registration).
 * For phone channel, phoneOtpDelivery defaults to "sms"; use "voice" for a voice call (e.g. kosher phones).
 */
authRouter.post("/send-login-code", async (req, res) => {
  try {
    const channelRaw = req.body?.channel
    if (channelRaw !== "email" && channelRaw !== "phone") {
      return res.status(400).json({ success: false, error: "channel must be email or phone" })
    }
    const channel = channelRaw === "email" ? OtpChannelEnum.email : OtpChannelEnum.phone

    let target: string
    if (channel === OtpChannelEnum.email) {
      const emailRaw = req.body?.email
      if (!emailRaw || typeof emailRaw !== "string") {
        return res.status(400).json({ success: false, error: "Email required" })
      }
      const email = emailRaw.trim().toLowerCase()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ success: false, error: "Invalid email" })
      }
      target = email
    } else {
      const phoneRaw = req.body?.phone
      if (!phoneRaw || typeof phoneRaw !== "string") {
        return res.status(400).json({ success: false, error: "Phone required" })
      }
      if (!isValidPhoneInput(phoneRaw)) {
        return res.status(400).json({ success: false, error: "Invalid phone number" })
      }
      target = normalizePhone(phoneRaw)
    }

    const now = Date.now()
    const ck = cooldownKey(channel, target)
    const last = lastLoginCodeSentAt.get(ck) ?? 0
    if (now - last < SEND_CODE_COOLDOWN_MS) {
      return res.status(429).json({
        success: false,
        error: "Please wait before requesting another code",
      })
    }
    lastLoginCodeSentAt.set(ck, now)

    const user = await findUserByOtpTarget(channel, target)
    const userExists = Boolean(user)

    const code = randomSixDigitCode()
    const codeHash = await bcrypt.hash(code, OTP_BCRYPT_ROUNDS)
    const expiresAt = new Date(now + OTP_EXPIRY_MS)

    await prisma.loginOtp.deleteMany({
      where: { channel, target, consumedAt: null } as Prisma.LoginOtpWhereInput,
    })

    await prisma.loginOtp.create({
      data: { channel, target, codeHash, expiresAt } as unknown as Prisma.LoginOtpUncheckedCreateInput,
    })

    if (channel === OtpChannelEnum.email) {
      await sendLoginOtpEmail(target, code)
    } else {
      const deliveryRaw = req.body?.phoneOtpDelivery
      const delivery =
        deliveryRaw === "voice" ? ("voice" as const) : ("sms" as const)
      if (delivery === "voice") {
        await sendLoginOtpVoice(target, code)
      } else {
        await sendLoginOtpSms(target, code)
      }
    }

    return res.json({
      success: true,
      data: {
        userExists,
        expiresInSeconds: Math.floor(OTP_EXPIRY_MS / 1000),
      },
    })
  } catch (err) {
    console.error("[Auth] send-login-code error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

/**
 * POST /api/users/auth/verify-login-code
 * Body: { channel, email?, phone?, code }
 */
authRouter.post("/verify-login-code", async (req, res) => {
  try {
    const channelRaw = req.body?.channel
    if (channelRaw !== "email" && channelRaw !== "phone") {
      return res.status(400).json({ success: false, error: "channel must be email or phone" })
    }
    const channel = channelRaw === "email" ? OtpChannelEnum.email : OtpChannelEnum.phone

    let target: string
    if (channel === OtpChannelEnum.email) {
      const emailRaw = req.body?.email
      if (!emailRaw || typeof emailRaw !== "string") {
        return res.status(400).json({ success: false, error: "Email required" })
      }
      target = emailRaw.trim().toLowerCase()
    } else {
      const phoneRaw = req.body?.phone
      if (!phoneRaw || typeof phoneRaw !== "string") {
        return res.status(400).json({ success: false, error: "Phone required" })
      }
      target = normalizePhone(phoneRaw)
    }

    const codeRaw = req.body?.code
    if (!codeRaw || typeof codeRaw !== "string") {
      return res.status(400).json({ success: false, error: "Code required" })
    }
    const code = String(codeRaw).replace(/\D/g, "").slice(0, 6)
    if (code.length !== 6) {
      return res.status(400).json({ success: false, error: "Invalid code" })
    }

    const record = await prisma.loginOtp.findFirst({
      where: {
        channel,
        target,
        consumedAt: null,
        expiresAt: { gt: new Date() },
      } as Prisma.LoginOtpWhereInput,
      orderBy: { createdAt: "desc" },
    })

    if (!record) {
      return res.status(401).json({ success: false, error: "Invalid or expired code" })
    }

    const ok = await bcrypt.compare(code, record.codeHash)
    if (!ok) {
      return res.status(401).json({ success: false, error: "Invalid code" })
    }

    await prisma.loginOtp.update({
      where: { id: record.id },
      data: { consumedAt: new Date() },
    })

    const user = await findUserByOtpTarget(channel, target)

    if (user) {
      const updated = await prisma.user.update({
        where: { id: user.id },
        data: { isOnline: true, lastActive: new Date() },
        include: userInclude,
      })

      const tokens = generateTokens(updated.id)
      setTokenCookies(res, tokens)

      return res.json({
        success: true,
        data: {
          status: "authenticated" as const,
          userId: updated.id,
          tokens,
          user: toUserPublic(updated as unknown as UserWithGroups),
        },
      })
    }

    const registrationToken = signRegistrationChallenge(
      channel === OtpChannelEnum.email
        ? { channel: "email", email: target }
        : { channel: "phone", phone: target }
    )

    return res.json({
      success: true,
      data: {
        status: "needs_registration" as const,
        channel: channel === OtpChannelEnum.email ? ("email" as const) : ("phone" as const),
        email: channel === OtpChannelEnum.email ? target : null,
        phone: channel === OtpChannelEnum.phone ? target : null,
        registrationToken,
      },
    })
  } catch (err) {
    console.error("[Auth] verify-login-code error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

authRouter.post("/register", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      nickname,
      email,
      phoneNumber,
      language,
      dateOfBirth,
      gender,
      locale,
      registrationToken,
    } = req.body

    if (
      !firstName ||
      !lastName ||
      !nickname ||
      !email ||
      !phoneNumber ||
      !language ||
      !dateOfBirth ||
      !gender
    ) {
      return res.status(400).json({ success: false, error: "Missing required fields" })
    }

    if (!registrationToken || typeof registrationToken !== "string") {
      return res.status(400).json({
        success: false,
        error: "Registration verification required — complete email or phone code first",
      })
    }

    const challenge = verifyRegistrationChallenge(registrationToken)
    if (!challenge) {
      return res.status(401).json({ success: false, error: "Invalid or expired verification" })
    }

    const emailNorm = String(email).trim().toLowerCase()
    const phoneNorm = normalizePhone(String(phoneNumber))

    if (challenge.channel === "email") {
      if (!challenge.email || challenge.email !== emailNorm) {
        return res.status(400).json({ success: false, error: "Email must match verified address" })
      }
    } else if (challenge.channel === "phone") {
      if (!challenge.phone || normalizePhone(challenge.phone) !== phoneNorm) {
        return res.status(400).json({ success: false, error: "Phone must match verified number" })
      }
    }

    const dob = new Date(dateOfBirth)
    if (Number.isNaN(dob.getTime())) {
      return res.status(400).json({ success: false, error: "Invalid dateOfBirth" })
    }

    const g = String(gender).toLowerCase()
    const normalizedGender = g === "male" || g === "female" || g === "other" ? g : "other"

    const existingEmail = await prisma.user.findUnique({
      where: { email: emailNorm },
    })
    if (existingEmail) {
      return res.status(409).json({ success: false, error: "Email already registered" })
    }

    const existingPhone = await prisma.user.findFirst({
      where: { phoneNumber: phoneNorm },
    })
    if (existingPhone) {
      return res.status(409).json({ success: false, error: "Phone number already registered" })
    }

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        nickname,
        email: emailNorm,
        phoneNumber: phoneNorm,
        language: String(language),
        passwordHash: null,
        dateOfBirth: dob,
        gender: normalizedGender as Gender,
        locale: (locale ?? "en") as Locale,
      } as unknown as Prisma.UserCreateInput,
      include: userInclude,
    })

    const tokens = generateTokens(user.id)
    setTokenCookies(res, tokens)

    return res.json({
      success: true,
      data: {
        userId: user.id,
        tokens,
        user: toUserPublic(user as unknown as UserWithGroups),
      },
    })
  } catch (err) {
    console.error("[Auth] Register error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

authRouter.post("/logout", async (_req, res) => {
  res.clearCookie("accessToken", { path: "/", ...(process.env.COOKIE_DOMAIN ? { domain: process.env.COOKIE_DOMAIN } : {}) })
  res.clearCookie("refreshToken", { path: "/", ...(process.env.COOKIE_DOMAIN ? { domain: process.env.COOKIE_DOMAIN } : {}) })
  return res.json({ success: true, data: null })
})

/** Returns new access JWT and sets cookies, or null if refresh token missing / invalid. */
function tryRefreshSession(
  req: import("express").Request,
  res: import("express").Response
): string | null {
  const rt = req.cookies?.refreshToken
  if (typeof rt !== "string" || !rt.trim()) return null
  try {
    const decoded = jwt.verify(rt, JWT_SECRET) as { userId: string; type?: string }
    if (decoded.type !== "refresh" || !decoded.userId) return null
    const tokens = generateTokens(decoded.userId)
    setTokenCookies(res, tokens)
    return tokens.accessToken
  } catch {
    return null
  }
}

function userIdFromAccessJwt(token: string): string | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; type?: string }
    if (decoded.type === "refresh") return null
    if (!decoded.userId) return null
    return decoded.userId
  } catch {
    return null
  }
}

authRouter.get("/me", async (req, res) => {
  try {
    let token = accessTokenFromRequest(req) ?? null
    let userId = token ? userIdFromAccessJwt(token) : null

    if (!userId) {
      const newAccess = tryRefreshSession(req, res)
      if (newAccess) {
        token = newAccess
        userId = userIdFromAccessJwt(token)
      }
    }

    if (!userId) {
      return res.status(401).json({ success: false, error: "Not authenticated" })
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: userInclude,
    })
    if (!user) {
      return res.status(401).json({ success: false, error: "User not found" })
    }

    return res.json({
      success: true,
      data: toUserPublic(user as unknown as UserWithGroups),
    })
  } catch (err) {
    console.error("[Auth] /me error:", err)
    return res.status(401).json({ success: false, error: "Token expired" })
  }
})
