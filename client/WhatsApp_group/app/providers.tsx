"use client"

import type { ReactNode } from "react"
import { UserSessionProvider } from "@/contexts/user-session-context"

export function Providers({ children }: { children: ReactNode }) {
  return <UserSessionProvider>{children}</UserSessionProvider>
}
