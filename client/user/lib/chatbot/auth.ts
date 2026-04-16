// =============================================================================
// Mentalica - Authentication Utilities
// =============================================================================
// Lightweight auth utilities for Cursor to build upon. Currently returns
// mock data. Replace with your auth provider of choice.
//
// BACKEND IMPLEMENTATION OPTIONS (for Cursor):
//
// Option A: Supabase Auth (Recommended for fastest setup)
//   - Install: pnpm add @supabase/supabase-js @supabase/ssr
//   - Use Supabase's built-in auth with email/password or magic link
//   - RLS policies handle data access per-user automatically
//   - See: https://supabase.com/docs/guides/auth
//
// Option B: NextAuth.js / Auth.js
//   - Install: pnpm add next-auth
//   - Supports many providers (Google, GitHub, email)
//   - Good if you need social login
//   - See: https://authjs.dev
//
// Option C: Custom JWT Auth
//   - Build your own with bcrypt + jose (JWT)
//   - Full control but more work
//   - Store sessions in HTTP-only cookies
//
// SECURITY CHECKLIST:
// [ ] Password hashing with bcrypt (10+ rounds)
// [ ] HTTP-only, secure, SameSite cookies for sessions
// [ ] CSRF protection on mutation endpoints
// [ ] Rate limiting on auth endpoints
// [ ] Input validation and sanitization
// [ ] Row-Level Security if using Supabase
// =============================================================================

import type { UserPublic, Session, UserRole } from "./types"

// ---------------------------------------------------------------------------
// Session Management
// ---------------------------------------------------------------------------

/**
 * Get the current session from cookies/storage
 * TODO: Replace with real session retrieval
 *
 * Supabase example:
 *   import { createClient } from "@/lib/supabase/server"
 *   const supabase = await createClient()
 *   const { data: { session } } = await supabase.auth.getSession()
 */
export async function getSession(): Promise<Session | null> {
  // TODO: Replace with real session check
  return {
    userId: "current",
    tokens: {
      accessToken: "mock-token-xxx",
      refreshToken: "mock-refresh-xxx",
    },
    user: getMockUser(),
  }
}

/**
 * Get the current authenticated user
 * Returns null if not authenticated
 */
export async function getAuthUser(): Promise<UserPublic | null> {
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
 * TODO: Replace with real token from session
 */
export function getAuthHeaders(): HeadersInit {
  // TODO: Replace with real auth token
  // const token = cookies().get("auth-token")?.value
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
 * TODO: Implement with your auth provider
 *
 * Supabase example:
 *   const { data, error } = await supabase.auth.signInWithPassword({
 *     email, password
 *   })
 */
export async function signIn(
  _email: string,
  _password: string
): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with real authentication
  // 1. Validate credentials against database
  // 2. Hash password comparison with bcrypt
  // 3. Create session / set cookie
  // 4. Return user data

  return { success: true }
}

/**
 * Sign out the current user
 * TODO: Implement with your auth provider
 */
export async function signOut(): Promise<void> {
  // TODO: Replace with real sign out
  // 1. Destroy session
  // 2. Clear cookies
  // 3. Redirect to login page
}

/**
 * Register a new user
 * TODO: Implement with your auth provider
 */
export async function signUp(
  _email: string,
  _password: string,
  _name: string,
  _role: UserRole = "participant"
): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with real registration
  // 1. Validate input (email format, password strength)
  // 2. Check if email already exists
  // 3. Hash password with bcrypt
  // 4. Create user in database
  // 5. Create session / set cookie
  // 6. Send welcome email (optional)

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
export async function requireAuth(requiredRole: UserRole = "participant"): Promise<UserPublic> {
  const user = await getAuthUser()

  if (!user) {
    // TODO: Replace with actual redirect
    // redirect("/login")
    throw new Error("Not authenticated")
  }

  const authorized = await hasRole(requiredRole)
  if (!authorized) {
    // TODO: Replace with actual redirect
    // redirect("/unauthorized")
    throw new Error("Insufficient permissions")
  }

  return user
}

// ---------------------------------------------------------------------------
// Mock Data (remove when real auth is implemented)
// ---------------------------------------------------------------------------

function getMockUser(): UserPublic {
  const dob = new Date("1992-06-15T00:00:00.000Z")
  return {
    _id: "current",
    firstName: "You",
    lastName: "",
    nickname: "You",
    name: "You",
    email: "user@mentalica.com",
    phoneNumber: "",
    language: "en",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "participant",
    locale: "en",
    dateOfBirth: dob.toISOString(),
    yearOfBirth: dob.getUTCFullYear(),
    gender: "female",
    isOnline: true,
    lastActive: new Date().toISOString(),
    groupIds: ["group-1"],
  }
}
