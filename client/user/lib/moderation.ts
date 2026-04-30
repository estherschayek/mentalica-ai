import type { ModerationResult } from "./types"

export type { ModerationResult } from "./types"

/** Client-side moderation stub (optional call before send). Server route has its own logic. */
export async function moderateMessage(_text: string): Promise<ModerationResult> {
  return {
    safe: true,
    flags: [],
    severity: "low",
    confidence: 1,
    suggestedAction: "allow",
    explanation: "Local moderation stub: allowed.",
  }
}
