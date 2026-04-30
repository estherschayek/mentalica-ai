/**
 * Values for Prisma `OtpChannel` (`LoginOtp.channel`).
 * Must match `enum OtpChannel` in `prisma/schema.prisma`.
 */
export const OtpChannelEnum = {
  email: "email",
  phone: "phone",
} as const

export type OtpChannel = (typeof OtpChannelEnum)[keyof typeof OtpChannelEnum]
