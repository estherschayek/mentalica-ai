-- CreateEnum
CREATE TYPE "OtpChannel" AS ENUM ('email', 'phone');

-- Recreate login_otps with channel + target (drops pending OTPs)
DROP TABLE IF EXISTS "login_otps";

CREATE TABLE "login_otps" (
    "id" TEXT NOT NULL,
    "channel" "OtpChannel" NOT NULL,
    "target" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "login_otps_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "login_otps_channel_target_idx" ON "login_otps"("channel", "target");

-- Unique phone numbers (fails if duplicates exist — clean data first)
CREATE UNIQUE INDEX "users_phoneNumber_key" ON "users"("phoneNumber");
