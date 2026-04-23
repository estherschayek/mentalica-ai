// Frontend re-exports backend domain types to keep one source of truth.
// This removes manual sync between `frontend/lib/types.ts` and `backend/src/types.ts`.
export type * from "../../backend/src/types.ts"
