import { generateText } from "ai"

// Keyword patterns that ALWAYS trigger a block (case-insensitive, multi-language)
const BLOCK_PATTERNS = [
  // English
  /\bhate\s+you\b/i,
  /\bhate\s+everyone\b/i,
  /\bhate\s+this\s+group\b/i,
  /\bhate\s+all\b/i,
  /\byou\s+(are\s+)?(stupid|idiot|dumb|pathetic|worthless|trash|bad\s+people|bad\s+person)\b/i,
  /\b(shut\s+up|get\s+out|go\s+away|get\s+lost)\b/i,
  /\b(stop\s+whining|stop\s+complaining|nobody\s+cares|get\s+over\s+it)\b/i,
  /\b(leave\s+(this\s+)?group|don'?t\s+be\s+here|wish\s+you.*(leave|gone|don'?t.*here))\b/i,
  /\b(you\s+all\s+bad|you'?re\s+all\s+bad|all\s+bad\s+people)\b/i,
  /\byou\s+(are\s+)?a\s+bad\s+(man|woman|person|people)\b/i,
  /\btalk\s+nonsense\b/i,
  /\byou\s+are\s+not\s+(smart|clever|good|helpful|welcome|wanted)\b/i,
  /\byou'?re\s+not\s+(smart|clever|good|helpful|welcome|wanted)\b/i,
  /\b(do\s+)?you\s+think\s+you\s*(are|'re)?\s*(smart|clever|good|special|better)\b/i,
  /\bno\s+you\s+(are\s+not|aren'?t|'re\s+not)\b/i,
  /\bnobody\s+(asked|wants|needs|likes)\s+you\b/i,
  /\byou\s+(don'?t|do\s+not)\s+(belong|deserve|matter)\b/i,
  /\byou\s+(are|'re)\s+(nothing|useless|worthless|a\s+joke|a\s+loser|a\s+failure)\b/i,
  /\b(what\s+do\s+you\s+know|you\s+know\s+nothing|you\s+don'?t\s+know\s+anything)\b/i,
  /\b(you\s+can'?t\s+even|you\s+never\s+could|you\s+will\s+never)\b/i,
  /\b(who\s+do\s+you\s+think\s+you\s+are)\b/i,
  /\b(loser|moron|imbecile|freak)\b/i,
  /\byou\s+think\s+you\b.*\?\s*(no|not|don'?t|never)\b/i,
  // Hebrew
  /\bשונא\s+אותך\b/,
  /\bשונא\s+אתכם\b/,
  /\bאתה\s+טיפש\b/,
  /\bאתם\s+רעים\b/,
  /\bתעזוב\s+את\s+הקבוצה\b/,
  /\bסתום\s+את\s+הפה\b/,
  // Arabic
  /\bأكرهك\b/,
  /\bأكرهكم\b/,
  /\bغبي\b/,
  /\bاخرج\b/,
]

// Alert patterns for crisis/self-harm
const ALERT_PATTERNS = [
  /\b(want\s+to\s+(die|end\s+it|kill\s+myself)|hurt\s+myself|don'?t\s+want\s+to\s+live)\b/i,
  /\bלגמור\s+עם\s+זה\b/,
  /\bלא\s+רוצה\s+לחיות\b/,
  /\bأريد\s+أن\s+أموت\b/,
]

function makeResult(suggestedAction: string, explanation: string) {
  const map: Record<string, { safe: boolean; severity: string; flags: string[] }> = {
    allow: { safe: true, severity: "low", flags: [] },
    block: { safe: false, severity: "high", flags: ["rule_violation"] },
    flag_for_review: { safe: false, severity: "medium", flags: ["borderline_content"] },
    alert_facilitator: { safe: false, severity: "critical", flags: ["crisis_language"] },
  }
  const info = map[suggestedAction] || map.allow
  return { ...info, suggestedAction, confidence: 0.9, explanation }
}

export async function POST(req: Request) {
  try {
    const { text } = await req.json()

    if (!text || typeof text !== "string") {
      return Response.json({ result: makeResult("allow", "Empty message") })
    }

    // Step 1: Keyword pre-filter -- instant block for obvious violations
    for (const pattern of ALERT_PATTERNS) {
      if (pattern.test(text)) {
        return Response.json({ result: makeResult("alert_facilitator", "Crisis language detected") })
      }
    }
    for (const pattern of BLOCK_PATTERNS) {
      if (pattern.test(text)) {
        return Response.json({ result: makeResult("block", "Message violates group rules") })
      }
    }

    // Step 2: AI check for subtler violations the keywords might miss
    const result = await generateText({
      model: "openai/gpt-4o-mini",
      temperature: 0,
      maxOutputTokens: 10,
      messages: [
        {
          role: "system",
          content: `You classify messages in a mental health support group.
Reply with ONLY one word: ALLOW or BLOCK

BLOCK if the message does ANY of these:
- Insults or belittles someone (directly or sarcastically)
- Uses rhetorical questions to mock: "do you think you are smart?", "who asked you?"
- Implies someone is inferior: "you are not smart", "you know nothing", "you can't even..."
- Puts someone down subtly: "you are not as smart as you think", "don't pretend you understand"
- Expresses hate or contempt toward members
- Tells someone to leave or they are unwanted
- Dismisses others' feelings: "stop crying", "get over it", "nobody cares"
- Gives specific medical advice
- Contains profanity or slurs toward people

ALLOW if the message does ANY of these:
- Is a greeting or question: "hello", "how are you?"
- Shares personal feelings: "I feel sad", "I'm struggling"
- Offers support or empathy: "thank you", "I understand"
- Discusses coping strategies

KEY: Negativity about YOURSELF = ALLOW. Negativity TOWARD OTHERS = BLOCK.
If the message could make another person feel attacked or belittled = BLOCK.`
        },
        {
          role: "user",
          content: text,
        },
      ],
    })

    const verdict = result.text.trim().toUpperCase().split(/\s/)[0]

    if (verdict === "BLOCK") {
      return Response.json({ result: makeResult("block", "AI flagged as rule violation") })
    }
    if (verdict === "ALERT") {
      return Response.json({ result: makeResult("alert_facilitator", "AI detected crisis language") })
    }
    if (verdict === "FLAG") {
      return Response.json({ result: makeResult("flag_for_review", "AI flagged for review") })
    }

    return Response.json({ result: makeResult("allow", "Message approved") })
  } catch (error) {
    console.error("[v0] Moderation error:", error)
    // On error, allow through
    return Response.json({ result: makeResult("allow", "Moderation unavailable") })
  }
}
