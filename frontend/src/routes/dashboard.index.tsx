import { createFileRoute } from "@tanstack/react-router"
import { HeroCarousel } from "@/components/HeroCarousel/HeroCarousel"
import { ProviderLogoCarousel } from "@/components/shared/ProviderLogoCarousel"
import { CategoryGameRows } from "@/features/games/CategoryGameRows"
import { GameCatalogSection } from "@/features/games/GameCatalogSection"
import { TrendingGamesRow } from "@/features/games/TrendingGamesRow"

export const Route = createFileRoute("/dashboard/")({
  component: Dashboard,
})

function Dashboard() {
  return (
    <div className="flex flex-col gap-[20px]">
      <div className="-mx-4 sm:-mx-6">
        <HeroCarousel compact />
      </div>

      <ProviderLogoCarousel />

      <TrendingGamesRow />

      <CategoryGameRows />

      <GameCatalogSection showCategoryTabs />
    </div>
  )
}
