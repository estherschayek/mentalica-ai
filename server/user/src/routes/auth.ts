import crypto from "crypto"
import { Router } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import type { Gender, Locale, Prisma } from "@prisma/client"
import { prisma } from "../lib/prisma"
import { JWT_SECRET } from "../config"
import { toUserPublic, type UserWithGroups } from "../mappers/userPublic"
import { sendLoginOtpEmail } from "../services/mail"

export const authRouter = Router()

const BCRYPT_ROUNDS = 12
const OTP_BCRYPT_ROUNDS = 8
const OTP_EXPIRY_MS = 10 * 60 * 1000
const SEND_CODE_COOLDOWN_MS = 60 * 1000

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

function setTokenCookies(
  res: import("express").Response,
  tokens: { accessToken: string; refreshToken: string }
) {
  res.cookie("accessToken", tokens.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
  })
  res.cookie("refreshToken", tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
}

/**
 * POST /api/auth/send-login-code
 * If the email is registered, creates a one-time 6-digit code and emails it (SMTP or dev log).
 * Known users receive a 6-digit OTP by email; unknown emails get userExists: false (client redirects to registration).
 */
authRouter.post("/send-login-code", async (req, res) => {
  try {
    const emailRaw = req.body?.email
    if (!emailRaw || typeof emailRaw !== "string") {
      return res.status(400).json({ success: false, error: "Email required" })
    }
    const email = emailRaw.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: "Invalid email" })
    }

    const now = Date.now()
    const last = lastLoginCodeSentAt.get(email) ?? 0
    if (now - last < SEND_CODE_COOLDOWN_MS) {
      return res.status(429).json({
        success: false,
        error: "Please wait before requesting another code",
      })
    }

    lastLoginCodeSentAt.set(email, now)

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.json({
        success: true,
        data: { userExists: false as const },
      })
    }

    const code = randomSixDigitCode()
    const codeHash = await bcrypt.hash(code, OTP_BCRYPT_ROUNDS)
    const expiresAt = new Date(now + OTP_EXPIRY_MS)

    await prisma.loginOtp.deleteMany({
      where: { email, consumedAt: null },
    })

    await prisma.loginOtp.create({
      data: { email, codeHash, expiresAt },
    })

    await sendLoginOtpEmail(user.email, code)

    return res.json({
      success: true,
      data: {
        userExists: true as const,
        expiresInSeconds: Math.floor(OTP_EXPIRY_MS / 1000),
      },
    })
  } catch (err) {
    console.error("[Auth] send-login-code error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

/**
 * POST /api/auth/verify-login-code
 * Body: { email, code } — code is the 6-digit email OTP (not the account password).
 */
authRouter.post("/verify-login-code", async (req, res) => {
  try {
    const emailRaw = req.body?.email
    const codeRaw = req.body?.code
    if (!emailRaw || !codeRaw || typeof emailRaw !== "string" || typeof codeRaw !== "string") {
      return res.status(400).json({ success: false, error: "Email and code required" })
    }
    const email = emailRaw.trim().toLowerCase()
    const code = String(codeRaw).replace(/\D/g, "").slice(0, 6)
    if (code.length !== 6) {
      return res.status(400).json({ success: false, error: "Invalid code" })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: userInclude,
    })
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid code" })
    }

    const record = await prisma.loginOtp.findFirst({
      where: {
        email,
        consumedAt: null,
        expiresAt: { gt: new Date() },
      },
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
        userId: updated.id,
        tokens,
        user: toUserPublic(updated as unknown as UserWithGroups),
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
      password,
      dateOfBirth,
      gender,
      locale,
    } = req.body

    if (
      !firstName ||
      !lastName ||
      !nickname ||
      !email ||
      !phoneNumber ||
      !language ||
      !password ||
      !dateOfBirth ||
      !gender
    ) {
      return res.status(400).json({ success: false, error: "Missing required fields" })
    }

    const dob = new Date(dateOfBirth)
    if (Number.isNaN(dob.getTime())) {
      return res.status(400).json({ success: false, error: "Invalid dateOfBirth" })
    }

    const g = String(gender).toLowerCase()
    const normalizedGender =
      g === "male" || g === "female" || g === "other" ? g : "other"

    const existing = await prisma.user.findUnique({
      where: { email: String(email).toLowerCase() },
    })
    if (existing) {
      return res.status(409).json({ success: false, error: "Email already registered" })
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS)

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        nickname,
        email: String(email).toLowerCase(),
        phoneNumber: String(phoneNumber),
        language: String(language),
        passwordHash,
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

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, error: "Email and password required" })
    }

    const user = await prisma.user.findUnique({
      where: { email: String(email).toLowerCase() },
      include: userInclude,
    })
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid credentials" })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return res.status(401).json({ success: false, error: "Invalid credentials" })
    }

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
        userId: updated.id,
        tokens,
        user: toUserPublic(updated as unknown as UserWithGroups),
      },
    })
  } catch (err) {
    console.error("[Auth] Login error:", err)
    return res.status(500).json({ success: false, error: "Internal server error" })
  }
})

authRouter.post("/logout", async (_req, res) => {
  res.clearCookie("accessToken")
  res.clearCookie("refreshToken")
  return res.json({ success: true, data: null })
})

authRouter.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.accessToken
    if (!token) {
      return res.status(401).json({ success: false, error: "Not authenticated" })
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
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
