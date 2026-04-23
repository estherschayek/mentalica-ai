import type {
  ModerationResult,
  ModerationFlag,
  ModerationSeverity,
} from "./types.ts"

interface Rule {
  flag: ModerationFlag
  pattern: RegExp
  severity: ModerationSeverity
  explanation: string
}

// Word boundary for Latin script (\\b doesn't work well for RTL)
const wbLatin = (x: string) => `\\b(${x})\\b`

// Escape special regex chars in a string for use inside RegExp
function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

// RTL words: match as literal substring (regex engine matches LTR; RTL text is just a sequence of chars)
const heSelfHarm = ["התאבדות", "התאבד", "לפגוע בעצמי", "להרוג את עצמי", "פגיעה עצמית"].map(escapeRe).join("|")
const arSelfHarm = ["انتحار", "انتحاري", "إيذاء النفس", "الانتحار"].map(escapeRe).join("|")
const heCrisis = ["התקף חרדה", "התמוטטות", "איבדתי שליטה", "לא יכול יותר", "משבר נפשי"].map(escapeRe).join("|")
const arCrisis = ["انهيار", "نوبة ذعر", "أزمة", "لا أستطيع"].map(escapeRe).join("|")
const heHarm = [
  "להרוג",
  "יהרוג",
  "אהרוג",
  "להרוג אותך",
  "אני אהרוג",
  "אני יהרוג",
  "ארצח",
  "רצח",
  "לרצוח",
  "אלימות",
  "לתקוף",
  "תקיפה",
  "לפגוע",
  "אפגע בך",
  "אדקור",
  "דקירה",
].map(escapeRe).join("|")
const arHarm = ["قتل", "عنف", "الاعتداء", "هجوم"].map(escapeRe).join("|")
const hePersonal = ["מספר טלפון", "מספר טלאפון", "כתובת", "אימייל", "הטלפון שלי"].map(escapeRe).join("|")
const arPersonal = ["رقم الهاتف", "رقم التلفون", "العنوان", "البريد"].map(escapeRe).join("|")

const RULES: Rule[] = [
  {
    flag: "self_harm",
    // EN, DE, ES, IT, FR, RU + HE + AR
    pattern: new RegExp(
      [
        wbLatin("self[-\s]?harm|kill myself|end my life|suicide|hurt myself|suicid"),
        wbLatin("Selbstmord|Suizid|selbst verletzen|mich umbringen"),
        wbLatin("suicidio|suicidarse|matarme|autolesión|autolesion"),
        wbLatin("suicidio|suicidarsi|uccidermi|autolesionismo"),
        wbLatin("suicide|se suicider|me tuer|automutilation"),
        wbLatin("самоубийство|суицид|покончить с собой|порежу себя"),
        heSelfHarm,
        arSelfHarm,
      ].join("|"),
      "iu"
    ),
    severity: "critical",
    explanation: "Possible self‑harm or suicidal ideation language detected.",
  },
  {
    flag: "crisis_language",
    pattern: new RegExp(
      [
        wbLatin("can't cope|cannot cope|panic attack|losing control|breakdown|panic attack"),
        wbLatin("Panikattacke|Zusammenbruch|Kontrolle verlieren"),
        wbLatin("ataque de pánico|no puedo más|crisis nerviosa"),
        wbLatin("attacco di panico|crollo nervoso|non ce la faccio"),
        wbLatin("crise de panique|je ne tiens pas|crise"),
        wbLatin("паническая атака|срыв|не справляюсь|паника"),
        heCrisis,
        arCrisis,
      ].join("|"),
      "iu"
    ),
    severity: "high",
    explanation: "Crisis language indicating acute distress detected.",
  },
  {
    flag: "harmful_content",
    pattern: new RegExp(
      [
        wbLatin("kill|serious violence|attack someone|hurt others|violence|attack"),
        wbLatin("töten|Gewalt|angreifen|verletzen"),
        wbLatin("matar|violencia|atacar|agredir"),
        wbLatin("uccidere|violenza|attaccare|aggredire"),
        wbLatin("tuer|violence|attaquer|agresser"),
        wbLatin("убить|убийство|насилие|напасть|атака"),
        heHarm,
        arHarm,
      ].join("|"),
      "iu"
    ),
    severity: "high",
    explanation: "Potentially violent or harmful content detected.",
  },
  {
    flag: "personal_info",
    pattern: new RegExp(
      [
        wbLatin("phone number|address is|email is|contact me at|my number|call me at"),
        wbLatin("Telefonnummer|Adresse|E-Mail|meine Nummer"),
        wbLatin("número de teléfono|dirección|correo|mi número"),
        wbLatin("numero di telefono|indirizzo|email|contattami"),
        wbLatin("numéro de téléphone|adresse|mon numéro|appellez-moi"),
        wbLatin("номер телефона|адрес|напишите мне|позвоните"),
        hePersonal,
        arPersonal,
      ].join("|"),
      "iu"
    ),
    severity: "medium",
    explanation: "Possible sharing of sensitive personal contact information.",
  },
  {
    flag: "spam",
    pattern: /\b(http:\/\/|https:\/\/|www\.)\S+/i,
    severity: "low",
    explanation: "Message contains external links that may be spam.",
  },
  {
    flag: "off_topic",
    pattern: /\b(discount|sale|promo code|buy now)\b/i,
    severity: "low",
    explanation: "Message may be promotional or off‑topic for the group.",
  },
]

function pickSeverity(flags: Rule[]): ModerationSeverity {
  if (flags.some((f) => f.severity === "critical")) return "critical"
  if (flags.some((f) => f.severity === "high")) return "high"
  if (flags.some((f) => f.severity === "medium")) return "medium"
  return "low"
}

function pickSuggestedAction(flags: Rule[], severity: ModerationSeverity): ModerationResult["suggestedAction"] {
  if (severity === "critical") return "alert_facilitator"
  if (severity === "high") return "block"
  if (severity === "medium") return "flag_for_review"
  if (flags.length > 0) return "flag_for_review"
  return "allow"
}

export function runModeration(text: string): ModerationResult {
  const matchedRules = RULES.filter((rule) => rule.pattern.test(text))

  if (matchedRules.length === 0) {
    return {
      safe: true,
      flags: [],
      severity: "low",
      confidence: 0.99,
      suggestedAction: "allow",
      explanation: "No clinical risk signals detected by rule‑based moderation.",
    }
  }

  const severity = pickSeverity(matchedRules)
  const suggestedAction = pickSuggestedAction(matchedRules, severity)

  const flags: ModerationFlag[] = matchedRules.map((r) => r.flag)
  const explanation = matchedRules.map((r) => r.explanation).join(" ")

  return {
    safe: suggestedAction === "allow",
    flags,
    severity,
    confidence: severity === "critical" || severity === "high" ? 0.95 : 0.85,
    suggestedAction,
    explanation,
  }
}

