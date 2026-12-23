import { createFileRoute } from "@tanstack/react-router"
import { GameCatalogSection } from "@/features/games/GameCatalogSection"
import { useProviders } from "@/hooks/useProviders"

export const Route = createFileRoute("/dashboard/provider/$providerCode")({
  component: ProviderGamesPage,
})

function ProviderGamesPage() {
  const { providerCode } = Route.useParams()
  const { data: providers } = useProviders()
  const name = providers?.find((provider) => provider.code === providerCode)?.name

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-[color:var(--sb-text-primary)]">{name ?? "Provider games"}</h1>
      {/* key: switching provider remounts the lobby so its filters reset to the new provider. */}
      <GameCatalogSection key={providerCode} showCategoryTabs initialProvider={providerCode} />
    </div>
  )
}
