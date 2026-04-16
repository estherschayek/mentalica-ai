import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mentalica AI — Registration",
  description:
    "A safe space to grow stronger together — join Mentalica AI for personalized mental wellness support",
}

export default function RegistrationLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
