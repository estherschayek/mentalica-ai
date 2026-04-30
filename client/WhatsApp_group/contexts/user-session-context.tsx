"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { User } from "@/lib/types"
import { getCurrentUser } from "@/lib/api"

export type UserSessionState = {
  user: User | null
  loading: boolean
  refresh: () => Promise<void>
}

const UserSessionContext = createContext<UserSessionState | null>(null)

export function UserSessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const res = await getCurrentUser()
    if (res.success && res.data) {
      setUser(res.data)
    } else {
      setUser(null)
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      await refresh()
      if (!cancelled) setLoading(false)
    })()
    return () => {
      cancelled = true
    }
  }, [refresh])

  const value = useMemo(
    () => ({
      user,
      loading,
      refresh,
    }),
    [user, loading, refresh]
  )

  return <UserSessionContext.Provider value={value}>{children}</UserSessionContext.Provider>
}

export function useUserSession(): UserSessionState {
  const ctx = useContext(UserSessionContext)
  if (!ctx) {
    throw new Error("useUserSession must be used within UserSessionProvider")
  }
  return ctx
}
