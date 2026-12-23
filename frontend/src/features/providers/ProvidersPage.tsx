import { motion } from "framer-motion"
import { useProviders } from "@/hooks/useProviders"
import { Link } from "@tanstack/react-router"
import { findProviderLogo } from "@/lib/providerLogo"

function ProviderCardSkeleton() {
  return <div className="mx-auto h-5 w-24 animate-pulse rounded-full bg-[color:var(--sb-content-alt)]" />
}

/**
 * All real, backend-synced providers (see useProviders()/GET
 * /api/catalog/providers) as a responsive grid. The live provider API has
 * no logo field at all (see data/providerLogos.ts), so this shows the real
 * logo artwork for the handful of providers we do have a file for
 * (name-matched, not id-matched — the static logo list has no relation to
 * the live provider ids), and falls back to the original plain-wordmark
 * treatment for every other real provider so the page still lists all of
 * them, not just the ones with art.
 */
export function ProvidersPage() {
  const { data: providers, isLoading, isError, refetch } = useProviders()

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-[color:var(--sb-text-primary)]">Providers</h1>

      {isLoading && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }, (_, i) => (
            <ProviderCardSkeleton key={i} />
          ))}
        </div>
      )}

      {isError && (
        <div role="alert" className="flex items-center justify-between gap-2 rounded-[var(--sb-radius-sm)] bg-red-500/10 px-3 py-2.5 text-sm text-red-300">
          Unable to load providers.
          <button type="button" onClick={() => refetch()} className="min-h-11 font-medium underline">
            Try Again
          </button>
        </div>
      )}

      {!isLoading && !isError && providers?.length === 0 && (
        <p className="text-sm text-[color:var(--sb-text-secondary)]">No providers available.</p>
      )}

      {!isLoading && !isError && providers && providers.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {providers.map((provider, index) => {
            const logo = findProviderLogo(provider.name)
            return (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.6) }}
                whileHover={{ y: -3 }}
                className={
                  logo
                    ? "flex items-center justify-center rounded-[var(--sb-radius-lg)] border border-[color:var(--sb-border)] bg-[color:var(--sb-content-alt)] px-4 py-8"
                    : "flex items-center justify-center px-3 py-6 text-center"
                }
              >
                <Link to="/dashboard/provider/$providerCode" params={{ providerCode: provider.code }} aria-label={`${provider.name} games`} className="flex w-full items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)]">
                  {logo ? (
                    <img src={logo.src} alt={provider.name} loading="lazy" className="h-14 w-auto object-contain sm:h-16" />
                  ) : (
                    <span className="text-base font-black tracking-wide text-[color:var(--sb-text-primary)]/55 transition-colors duration-300 hover:text-[color:var(--sb-accent-gold)] sm:text-lg">
                      {provider.name}
                    </span>
                  )}
                </Link>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
