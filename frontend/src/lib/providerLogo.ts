import { PROVIDER_LOGOS, type ProviderLogo } from "@/data/providerLogos"

/** a-z0-9 only, lowercased — so "3 Oaks Gaming" and a real API name like "3Oaks Gaming" match regardless of spacing/case. */
function normalize(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "")
}

const LOGO_BY_NORMALIZED_NAME = new Map(PROVIDER_LOGOS.map((logo) => [normalize(logo.name), logo]))

/** Longest normalized name first, so a substring match prefers the most specific logo (e.g. "Evolution WCX" over "Evolution WC"). */
const LOGOS_BY_LENGTH_DESC = [...PROVIDER_LOGOS].sort((a, b) => normalize(b.name).length - normalize(a.name).length)

/**
 * Best-effort name match between a real catalogue provider (e.g. "AmusnetDK") and our static logo
 * set — there is no id link between them. Exact normalized match first, then substring either way.
 */
export function findProviderLogo(providerName: string): ProviderLogo | undefined {
  const normalized = normalize(providerName)
  const exact = LOGO_BY_NORMALIZED_NAME.get(normalized)
  if (exact) return exact
  return LOGOS_BY_LENGTH_DESC.find((logo) => {
    const logoKey = normalize(logo.name)
    return normalized.includes(logoKey) || logoKey.includes(normalized)
  })
}
