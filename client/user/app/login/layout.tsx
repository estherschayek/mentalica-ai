import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mentalica AI — Sign in",
  description: "Sign in to your Mentalica AI companion",
}

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
