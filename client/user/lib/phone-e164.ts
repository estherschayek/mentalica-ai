import rawCountries from "./phone-countries.json"

export type PhoneCountry = { name: string; iso2: string; dial: string }

/** Sanitize source data: drop leading zeros on dial codes, drop empty. */
export const PHONE_COUNTRIES: PhoneCountry[] = (rawCountries as PhoneCountry[])
  .map((c) => ({
    ...c,
    dial: c.dial.replace(/^0+/, "") || c.dial,
  }))
  .filter((c) => c.dial.length > 0)
  .sort((a, b) => a.name.localeCompare(b.name))

/** Longest country code first so e.g. +1 does not swallow +1242. */
const BY_DIAL_DESC: PhoneCountry[] = [...PHONE_COUNTRIES].sort((a, b) => {
  if (b.dial.length !== a.dial.length) return b.dial.length - a.dial.length
  if (a.dial === "1" && b.dial === "1") {
    if (a.iso2 === "US") return -1
    if (b.iso2 === "US") return 1
    if (a.iso2 === "CA") return -1
    if (b.iso2 === "CA") return 1
    return a.name.localeCompare(b.name)
  }
  return a.name.localeCompare(b.name)
})

export function normalizeNationalDigits(raw: string): string {
  return raw.replace(/\D/g, "").replace(/^0+/, "")
}

export function composeE164(dial: string, nationalDigits: string): string {
  const d = dial.replace(/\D/g, "").replace(/^0+/, "")
  const n = normalizeNationalDigits(nationalDigits)
  if (!d || !n) return ""
  return `+${d}${n}`
}

/** Parse full E.164 digits (no +) into country + national using ITU prefixes. */
export function parseE164Digits(allDigits: string): { country: PhoneCountry; national: string } | null {
  const digits = allDigits.replace(/\D/g, "")
  if (!digits) return null
  for (const c of BY_DIAL_DESC) {
    if (digits.startsWith(c.dial)) {
      const national = digits.slice(c.dial.length)
      if (!national) continue
      if (c.dial === "1") {
        const us = PHONE_COUNTRIES.find((x) => x.iso2 === "US" && x.dial === "1")
        if (us) return { country: us, national }
      }
      return { country: c, national }
    }
  }
  return null
}

export function defaultCountryForLanguage(lang: string): PhoneCountry {
  const map: Record<string, string> = {
    en: "US",
    he: "IL",
    de: "DE",
    es: "ES",
    it: "IT",
    fr: "FR",
    ar: "SA",
    ru: "RU",
    pt: "PT",
    zh: "CN",
    ja: "JP",
    ko: "KR",
    nl: "NL",
    pl: "PL",
    tr: "TR",
    el: "GR",
    ro: "RO",
    hu: "HU",
    sv: "SE",
    fa: "IR",
  }
  const iso = map[lang] ?? "US"
  return PHONE_COUNTRIES.find((c) => c.iso2 === iso) ?? PHONE_COUNTRIES.find((c) => c.iso2 === "US")!
}
