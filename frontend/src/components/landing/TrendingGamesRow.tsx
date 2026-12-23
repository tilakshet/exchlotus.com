import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRight, Flame } from "lucide-react"
import { useGames } from "@/hooks/useGames"
import { TRENDING_GAME_IDS } from "@/data/trendingGames"
import { GameCard } from "@/features/games/GameCard"
import { GameLaunchModalConnected } from "@/features/games/GameLaunchModalConnected"
import type { Game } from "@/types/catalog"

/** Fixed 3-per-row on mobile, auto-fill `w-48`-ish sizing at `sm:` and up — same grid as the category/search pages (dashboard.category.$categoryCode.tsx, dashboard.search.tsx, GameCatalogSection.tsx). */
function TrendingCarouselSkeleton() {
  return (
    <div className="scrollbar-none flex gap-3 overflow-hidden">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="w-36 shrink-0 overflow-hidden rounded-(--landing-radius-md) border border-(--landing-border) sm:w-48">
          <div className="aspect-[4/3] animate-pulse bg-(--landing-bg-3)" />
        </div>
      ))}
    </div>
  )
}

/**
 * Landing page's "Trending Games" grid (--landing-* tokens) — same curated
 * id list and data logic as the dashboard's version
 * (features/games/TrendingGamesRow.tsx), just restyled for this surface's
 * token set. See data/trendingGames.ts for why this is a fixed id list
 * rather than a real "most played" ranking.
 */
export function TrendingGamesRow() {
  const [launchingGame, setLaunchingGame] = useState<Game | null>(null)
  const { data, isLoading } = useGames({ ids: [...TRENDING_GAME_IDS] })
  // The backend's ids-lookup always returns alphabetical-by-name (see
  // catalog.service.ts), not this array's order, so pinning a game first
  // here (e.g. Aviator/Chicken Road) requires re-sorting client-side.
  const games = data?.data && [...data.data].sort((a, b) => (TRENDING_GAME_IDS as readonly string[]).indexOf(a.gameId) - (TRENDING_GAME_IDS as readonly string[]).indexOf(b.gameId))

  if (isLoading) {
    return (
      <div>
        <TrendingGamesRowTitle />
        <TrendingCarouselSkeleton />
      </div>
    )
  }

  if (!games || games.length === 0) return null

  return (
    <div>
      <TrendingGamesRowTitle />
      <ul aria-label="Trending games" className="scrollbar-none flex gap-3 overflow-x-auto pb-2">
        {games.map((game) => (
          <li key={game.id} className="w-36 shrink-0 sm:w-48">
            <GameCard game={game} onPlay={setLaunchingGame} />
          </li>
        ))}
      </ul>
      {launchingGame && <GameLaunchModalConnected game={launchingGame} onClose={() => setLaunchingGame(null)} />}
    </div>
  )
}

function TrendingGamesRowTitle() {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h3 className="flex items-center gap-[10px] min-w-0 whitespace-nowrap text-[17px] max-[359px]:text-[15px] font-bold tracking-tight text-(--landing-text-primary) sm:text-2xl">
        <Flame className="size-[20px] shrink-0 text-(--brand-green-text)" aria-hidden="true" />
        Trending Games
      </h3>
      <Link
        to="/dashboard/casino"
        className="mj-icon-btn flex h-[34px] max-[359px]:px-[9px]! max-[359px]:text-[12px] shrink-0 items-center gap-[6px] whitespace-nowrap rounded-[8px] px-[12px] text-[13px] font-semibold sm:h-9 sm:px-3.5 sm:text-sm text-[color:var(--sb-text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)]"
      >
        Explore Games
        <ArrowRight className="size-[16px]" aria-hidden="true" />
      </Link>
    </div>
  )
}
