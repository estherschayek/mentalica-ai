// Placeholder moderation API — wire to your AI provider or backend when ready.
import type { ModerationResult } from "@/lib/chatbot/types"

export async function POST(req: Request) {
  try {
    const { text, senderId, groupId } = await req.json()

    if (!text) {
      return Response.json(
        { error: "Missing required field: text" },
        { status: 400 }
      )
    }

    void senderId
    void groupId

    const result: ModerationResult = {
      safe: true,
      flags: [],
      severity: "low",
      confidence: 1,
      suggestedAction: "allow",
      explanation: "Moderation stub: all messages allowed.",
    }
    return Response.json({ result })
  } catch (error) {
    console.error("Moderation error:", error)
    const fallbackResult: ModerationResult = {
      safe: true,
      flags: [],
      severity: "low",
      confidence: 0,
      suggestedAction: "allow",
      explanation: "Moderation service error; message allowed by default.",
    }
    return Response.json({ result: fallbackResult })
  }
}
