import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mentalica AI — Chat",
  description: "Your personal mental health support chat — a safe space for well-being",
}

export default function ChatbotLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
