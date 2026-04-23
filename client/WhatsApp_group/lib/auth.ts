// =============================================================================
// Mentalica - Authentication Utilities
// =============================================================================
// Current implementation returns temporary mock authentication data.
// =============================================================================

import type { User, Session, UserRole } from "./types"

// ---------------------------------------------------------------------------
// Session Management
// ---------------------------------------------------------------------------

/**
 * Get the current session from cookies/storage
 */
export async function getSession(): Promise<Session | null> {
  // Temporary mock session.
  return {
    userId: "current",
    token: "mock-token-xxx",
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    user: getMockUser(),
  }
}

/**
 * Get the current authenticated user
 * Returns null if not authenticated
 */
export async function getAuthUser(): Promise<User | null> {
  const session = await getSession()
  return session?.user ?? null
}

/**
 * Check if the current user has a specific role
 */
export async function hasRole(requiredRole: UserRole): Promise<boolean> {
  const user = await getAuthUser()
  if (!user) return false

  const roleHierarchy: Record<UserRole, number> = {
    participant: 0,
    facilitator: 1,
    admin: 2,
  }

  return roleHierarchy[user.role] >= roleHierarchy[requiredRole]
}

/**
 * Get auth headers for API requests
 */
export function getAuthHeaders(): HeadersInit {
  // Authorization header can be added when token-based auth is enabled.
  return {
    "Content-Type": "application/json",
    // "Authorization": `Bearer ${token}`,
  }
}

// ---------------------------------------------------------------------------
// Auth Actions (Server Actions for login/logout)
// ---------------------------------------------------------------------------

/**
 * Sign in with email and password
 */
export async function signIn(
  _email: string,
  _password: string
): Promise<{ success: boolean; error?: string }> {
  // Temporary mock sign-in.
  return { success: true }
}

/**
 * Sign out the current user
 */
export async function signOut(): Promise<void> {
  // Temporary mock sign-out.
}

/**
 * Register a new user
 */
export async function signUp(
  _email: string,
  _password: string,
  _name: string,
  _role: UserRole = "participant"
): Promise<{ success: boolean; error?: string }> {
  // Temporary mock sign-up.
  return { success: true }
}

// ---------------------------------------------------------------------------
// Auth Guard Component Helper
// ---------------------------------------------------------------------------

/**
 * Server-side auth check for protected pages
 * Use in page.tsx files:
 *
 *   export default async function ProtectedPage() {
 *     await requireAuth("facilitator")
 *     // ... page content
 *   }
 */
export async function requireAuth(requiredRole: UserRole = "participant"): Promise<User> {
  const user = await getAuthUser()

  if (!user) {
    throw new Error("Not authenticated")
  }

  const authorized = await hasRole(requiredRole)
  if (!authorized) {
    throw new Error("Insufficient permissions")
  }

  return user
}

// ---------------------------------------------------------------------------
// Mock Data (remove when real auth is implemented)
// ---------------------------------------------------------------------------

function getMockUser(): User {
  return {
    id: "current",
    name: "You",
    email: "user@mentalica.com",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "participant",
    locale: "en",
    isOnline: true,
    joinedDate: "2025-11-01",
    lastActive: new Date().toISOString(),
    groupIds: ["group-1"],
  }
}
