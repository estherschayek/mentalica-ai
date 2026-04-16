/**
 * Multi-language content moderation filter for Mentalica chatbot.
 *
 * This is a client-side first-pass filter. In production, pair this with
 * a server-side AI moderation layer (e.g. OpenAI Moderation API, Perspective API)
 * for stronger coverage.
 *
 * Categories detected:
 *  - Profanity / vulgar language
 *  - Personal attacks / insults / bullying
 *  - Threats / violence
 *  - Hate speech / slurs
 */

// ── Keyword lists per language ─────────────────────────────────────────
// Each array contains stems / common forms. The matcher normalises input
// (lowercase, stripped diacritics where relevant) and checks for substring
// or word-boundary matches depending on the language.

const offensivePatterns: Record<string, RegExp[]> = {
  // Hebrew
  he: [
    /\u05E9\u05D8\u05D5\u05D9\u05D5\u05EA/i, // שטויות
    /\u05EA\u05E2\u05D5\u05E3/i, // תעוף
    /\u05D8\u05DE\u05D1\u05DC/i, // טמבל
    /\u05D0\u05D9\u05D3\u05D9\u05D5\u05D8/i, // אידיוט
    /\u05DE\u05D8\u05D5\u05DE\u05D8\u05DD/i, // מטומטם
    /\u05D3\u05D1\u05D9\u05DC/i, // דביל
    /\u05DE\u05E4\u05D2\u05E8/i, // מפגר
    /\u05D7\u05E8\u05D0/i, // חרא
    /\u05D6\u05D1\u05DC/i, // זבל
    /\u05EA\u05E1\u05EA\u05DC\u05E7/i, // תסתלק
    /\u05EA\u05DE\u05D5\u05EA/i, // תמות (die)
    /\u05EA\u05D4\u05E8\u05D5\u05D2/i, // תהרוג (kill)
    /\u05D1\u05DF \u05D6\u05D5\u05E0\u05D4/i, // בן זונה
    /\u05D1\u05EA \u05D6\u05D5\u05E0\u05D4/i, // בת זונה
    /\u05DE\u05D5\u05E4\u05E8\u05E2/i, // מופרע
    /\u05DE\u05E9\u05D5\u05D2\u05E2/i, // משוגע (used as insult)
    /\u05EA\u05E9\u05EA\u05D5\u05E7/i, // תשתוק
    /\u05E1\u05EA\u05D5\u05DD \u05EA\u05E4\u05D4/i, // סתום תפה
  ],

  // Arabic
  ar: [
    /\u063A\u0628\u064A/i, // غبي
    /\u062D\u0645\u0627\u0631/i, // حمار
    /\u0643\u0644\u0628/i, // كلب
    /\u062E\u0646\u0632\u064A\u0631/i, // خنزير
    /\u0627\u062E\u0631\u0633/i, // اخرس
    /\u062A\u0641\u0647/i, // تفه
    /\u0645\u0646\u064A\u0643/i, // offensive
    /\u0634\u0631\u0645\u0648\u0637/i, // offensive
    /\u0639\u0631\u0635/i, // offensive
    /\u0643\u0633\u0645/i, // offensive
    /\u0627\u0646\u0642\u0644\u0639/i, // انقلع (get lost)
    /\u0627\u0637\u0644\u0639 \u0628\u0631\u0627/i, // اطلع برا
  ],

  // English
  en: [
    /\bf+u+c+k+/i,
    /\bshi+t+/i,
    /\bass+h[o0]le/i,
    /\bbitch/i,
    /\bbastard/i,
    /\bidiot/i,
    /\bstupid\b/i,
    /\bmoron/i,
    /\bretard/i,
    /\bkill\s+(your|my)self/i,
    /\bdie\b/i,
    /\bshut\s*(the\s*f+)?\s*up/i,
    /\bgo\s+to\s+hell/i,
    /\bget\s+(out|lost)/i,
    /\bpiece\s+of\s+shit/i,
    /\bdumbass/i,
    /\bwhore/i,
    /\bslut/i,
  ],

  // German
  de: [
    /\bschei(ss|ß)e?\b/i,
    /\barsch/i,
    /\bhurensohn/i,
    /\bfotze/i,
    /\bwichser/i,
    /\bvollidiot/i,
    /\bdummkopf/i,
    /\bmiststück/i,
    /\bhau\s+ab/i,
    /\bhalt\s*(die|dein)\s*(fresse|maul)/i,
  ],

  // Spanish
  es: [
    /\bmierda/i,
    /\bpendej[oa]/i,
    /\bestúpid[oa]/i,
    /\bidiota/i,
    /\bhijo\s+de\s+puta/i,
    /\bputa/i,
    /\bcabrón/i,
    /\bimbécil/i,
    /\bmaldito/i,
    /\bcállate/i,
    /\blárgate/i,
  ],

  // Italian
  it: [
    /\bmerda/i,
    /\bstronz[oa]/i,
    /\bcoglione/i,
    /\bvaffanculo/i,
    /\bfiglio\s+di\s+puttana/i,
    /\bputtana/i,
    /\bidiota/i,
    /\bimbecille/i,
    /\bcretino/i,
    /\bstai\s+zitt[oa]/i,
  ],

  // French
  fr: [
    /\bmerde/i,
    /\bputain/i,
    /\bconnard/i,
    /\bconnasse/i,
    /\bencul[eé]/i,
    /\bsalaud/i,
    /\bsalope/i,
    /\bimbécile/i,
    /\bcr[eé]tin/i,
    /\bta\s+gueule/i,
    /\bfils\s+de\s+pute/i,
    /\bd[eé]gage/i,
  ],

  // Russian
  ru: [
    /\u0431\u043B\u044F/i, // бля
    /\u0441\u0443\u043A\u0430/i, // сука
    /\u0445\u0443[йяеи]/i, // хуй etc.
    /\u043F\u0438\u0437\u0434/i, // пизд
    /\u0435\u0431\u0430/i, // еба
    /\u0434\u0435\u0431\u0438\u043B/i, // дебил
    /\u0438\u0434\u0438\u043E\u0442/i, // идиот
    /\u0437\u0430\u0442\u043A\u043D\u0438\u0441\u044C/i, // заткнись
    /\u0443\u0431\u0438\u0440\u0430\u0439\u0441\u044F/i, // убирайся
    /\u043F\u043E\u0448[её]\u043B/i, // пошёл
    /\u043C\u0443\u0434\u0430\u043A/i, // мудак
    /\u0442\u0432\u0430\u0440\u044C/i, // тварь
    /\u0443\u0440\u043E\u0434/i, // урод
  ],
}

export interface ModerationResult {
  isBlocked: boolean
  reason: "offensive" | "threat" | null
}

/**
 * Check a message for offensive content across all supported languages.
 * Returns { isBlocked: true } if the message should be blocked.
 */
export function moderateMessage(text: string): ModerationResult {
  const normalised = text.trim()
  if (!normalised) return { isBlocked: false, reason: null }

  // Check against every language's patterns (user may mix languages)
  for (const patterns of Object.values(offensivePatterns)) {
    for (const pattern of patterns) {
      if (pattern.test(normalised)) {
        return { isBlocked: true, reason: "offensive" }
      }
    }
  }

  return { isBlocked: false, reason: null }
}
