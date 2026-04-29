import { generateText } from "ai"

const localeFullNames: Record<string, string> = {
  en: "English",
  he: "Hebrew",
  de: "German",
  es: "Spanish",
  it: "Italian",
  fr: "French",
  ar: "Arabic",
  ru: "Russian",
}

export async function POST(req: Request) {
  try {
    const { text, locales } = await req.json()

    if (!text || !locales || !Array.isArray(locales) || locales.length === 0) {
      return Response.json({ translations: {} }, { status: 400 })
    }

    const targetLocales = locales as string[]
    const localeList = targetLocales
      .map((l) => `${l} (${localeFullNames[l] || l})`)
      .join(", ")

    const result = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `Translate the following text into each of these languages: ${localeList}.

Return ONLY a valid JSON object with locale codes as keys and translated text as values. No markdown, no explanation.
Example format: {"he":"...","de":"..."}

Keep the translation natural, conversational, and appropriate for a mental health support group chat.
Do NOT translate proper names (e.g. people's names).

Text to translate:
"${text}"`,
    })

    // Parse the JSON from the response text
    const jsonMatch = result.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return Response.json({ translations: {} })
    }

    const translations = JSON.parse(jsonMatch[0])
    return Response.json({ translations })
  } catch (error) {
    console.error("[v0] Translation error:", error)
    return Response.json({ translations: {} })
  }
}
