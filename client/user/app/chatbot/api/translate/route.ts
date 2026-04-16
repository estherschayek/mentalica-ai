// Placeholder translate API — replace with AI or backend translation when ready.

export async function POST(req: Request) {
  try {
    const { text, locales } = await req.json()

    if (!text || !locales || !Array.isArray(locales) || locales.length === 0) {
      return Response.json({ translations: {} }, { status: 400 })
    }

    const translations: Record<string, string> = {}
    for (const locale of locales as string[]) {
      translations[locale] = text
    }
    return Response.json({ translations })
  } catch (error) {
    console.error("Translation error:", error)
    return Response.json({ translations: {} })
  }
}
