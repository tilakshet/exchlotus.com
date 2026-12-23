import { useMemo } from "react"
import { Link } from "@tanstack/react-router"
import { PROVIDER_LOGOS, type ProviderLogo } from "@/data/providerLogos"
import { useProviders } from "@/hooks/useProviders"
import { findProviderLogo } from "@/lib/providerLogo"

/**
 * Auto-scrolling strip of provider wordmarks under the hero, shared by the landing page and the
 * dashboard home. Each logo links to that provider's games (/dashboard/provider/$providerCode).
 *
 * The logos are matched to the real, live provider list by name, so the strip only shows
 * providers that actually have games and every logo is clickable. Until the list has loaded (or
 * if it fails) it falls back to the static, non-clickable set so the strip is never empty.
 *
 * Marquee via .landing-marquee-x (pauses on hover/focus, respects prefers-reduced-motion — handled
 * globally in index.css) with a duration that scales with the logo count to keep a constant
 * per-logo pace. The list is rendered twice for the seamless loop; the second copy is aria-hidden
 * and not focusable so a screen reader / keyboard meets each provider once.
 */
const SECONDS_PER_LOGO = 1.3

interface StripItem {
  logo: ProviderLogo
  code?: string
  name: string
}

export function ProviderLogoCarousel() {
  const { data: providers } = useProviders()

  const items = useMemo<StripItem[]>(() => {
    const matched: StripItem[] = []
    const seen = new Set<string>()
    for (const provider of providers ?? []) {
      const logo = findProviderLogo(provider.name)
      if (!logo || seen.has(logo.src)) continue
      seen.add(logo.src)
      matched.push({ logo, code: provider.code, name: provider.name })
    }
    return matched.length > 0 ? matched : PROVIDER_LOGOS.map((logo) => ({ logo, name: logo.name }))
  }, [providers])

  const duration = `${Math.max(items.length, 8) * SECONDS_PER_LOGO}s`

  return (
    <div className="overflow-hidden py-0 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <ul className="landing-marquee-x flex w-max items-center gap-6 sm:gap-10" style={{ animationDuration: duration }}>
        {items.map((item) => (
          <LogoItem key={item.logo.src} item={item} />
        ))}
        {items.map((item) => (
          <LogoItem key={`${item.logo.src}-dup`} item={item} duplicate />
        ))}
      </ul>
    </div>
  )
}

function LogoItem({ item, duplicate = false }: { item: StripItem; duplicate?: boolean }) {
  const image = (
    <img
      src={item.logo.src}
      alt={duplicate ? "" : item.name}
      loading="lazy"
      className="h-full w-auto object-contain transition-transform duration-300 hover:scale-105"
    />
  )

  return (
    <li aria-hidden={duplicate || undefined} className="flex h-12 shrink-0 items-center sm:h-14">
      {item.code ? (
        <Link
          to="/dashboard/provider/$providerCode"
          params={{ providerCode: item.code }}
          tabIndex={duplicate ? -1 : undefined}
          aria-label={`${item.name} games`}
          className="h-full rounded-[6px] outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
        >
          {image}
        </Link>
      ) : (
        image
      )}
    </li>
  )
}
