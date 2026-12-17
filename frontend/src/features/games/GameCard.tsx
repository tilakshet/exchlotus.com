import { useState } from "react"
import { useNavigate } from "@tanstack/react-router"
import { Dices, Gem, Heart, Play, Rocket, Spade, type LucideIcon } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useFavorites } from "@/hooks/useFavorites"
import { useLivePlayingCount } from "@/hooks/useLivePlayingCount"
import { isLiveCasinoCategory } from "@/lib/categoryGroups"
import type { Game } from "@/types/catalog"

/**
 * One visual treatment per category, not a hash — a real design decision
 * (slots feel different from crash games) rather than arbitrary variety.
 * Used whenever a game has no banner art to fall back on. Each gradient
 * runs from one of the theme's two dark navy card tones into one of its
 * two accents (green/purple) — no colors outside the theme's palette.
 */
const categoryArt: Record<string, { icon: LucideIcon; from: string; to: string }> = {
  slots: { icon: Dices, from: "#0f4a12", to: "#7ddc57" },
  "live-casino": { icon: Spade, from: "#4a044e", to: "#f43f5e" },
  "crash-games": { icon: Rocket, from: "#7f1d1d", to: "#5fc43a" },
  "table-games": { icon: Gem, from: "#064e3b", to: "#34d399" },
}
const fallbackArt = { icon: Dices, from: "#081a08", to: "#5fc43a" }

/**
 * Real banner art (450x345 from the provider — a 4:3-ish landscape) already
 * has the game's name baked into the artwork, so the card just shows the
 * image full-bleed at its native-ish aspect ratio — no separate title/
 * provider caption layered on top. The fallback (no banner, or the image
 * failed to load) has no artwork to rely on, so that path keeps a name
 * label; everything else is identical between the two.
 */
export function GameCard({ game, onPlay }: { game: Game; onPlay: (game: Game) => void }) {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [imgFailed, setImgFailed] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const favorited = isFavorite(game.gameId)
  const art = (game.category?.code && categoryArt[game.category.code]) || fallbackArt
  const ArtIcon = art.icon
  const showName = !(!!game.bannerUrl && imgLoaded && !imgFailed)
  const hasBanner = !!game.bannerUrl && !imgFailed
  const playingCount = useLivePlayingCount(game.gameId)
  const isLive = !!game.category?.code && isLiveCasinoCategory(game.category.code)

  function handlePlay() {
    if (!isAuthenticated) {
      navigate({ to: "/login", search: { redirect: "/dashboard" } })
      return
    }
    onPlay(game)
  }

  return (
    <div className="group flex flex-col gap-1 sm:gap-1.5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--sb-radius-md)] border border-[color:var(--sb-border)] bg-[color:var(--sb-content-bg)] transition-all duration-200 group-hover:-translate-y-1 group-hover:border-[color:var(--sb-accent-gold)]/60 group-hover:shadow-[0_0_28px_-6px_var(--sb-accent-gold)] sm:rounded-[var(--sb-radius-lg)]">
        {/* Live indicator badge — small pulsing green dot pinned to the
            card's top-left corner, same ping+dot treatment as the "N
            Playing" badge below (useLivePlayingCount.ts). Derived from the
            game's own real category via isLiveCasinoCategory, not a
            caller-supplied flag, so it only ever appears on actual live
            dealer games (baccarat, roulette, andar bahar, ...) — never on
            Casino/slots/crash games, in any row this card renders in. */}
        {isLive && (
          <span aria-hidden="true" className="absolute left-1.5 top-1.5 z-10 flex size-2 sm:left-3 sm:top-3 sm:size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[color:var(--brand-green-text)] opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-[color:var(--brand-green-text)] sm:size-2.5" />
          </span>
        )}

        {/* Styled placeholder is ALWAYS rendered underneath the banner, so a
            slow, blank or failed image never leaves an empty dark box — the
            image simply fades in on top of it once it has really loaded. */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0d2a0d, #060906 70%)" }}
        >
          {/* Blur only: soft theme-green glows behind frosted glass — no
              per-game colors, no text on the card. */}
          <span aria-hidden="true" className="absolute -left-8 -top-8 size-28 rounded-full bg-[color:var(--brand-green)] opacity-60 blur-3xl sm:size-44" />
          <span aria-hidden="true" className="absolute -bottom-10 -right-8 size-28 rounded-full bg-[color:var(--brand-green-text)] opacity-25 blur-3xl sm:size-44" />
          <span aria-hidden="true" className="absolute inset-0 bg-white/[.04] backdrop-blur-xl" />
          <ArtIcon className="relative size-14 text-white/25 blur-[2px] sm:size-20" aria-hidden="true" strokeWidth={1.6} />
        </div>

        {hasBanner && (
          <img
            src={game.bannerUrl!}
            alt={game.gameName}
            loading="lazy"
            className={`absolute inset-0 size-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
          />
        )}

        {/* The whole card is the play trigger — image already carries the
            name, so there's no separate footer control to tap. The favorite
            button below is a sibling, not nested inside this, so it stays
            independently clickable above it (see z-10). */}
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Play ${game.gameName}`}
          className="absolute inset-0 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--sb-accent-gold)]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span
              className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-bold text-[color:var(--sb-accent-gold-fg)] shadow-[0_8px_24px_-6px_rgba(0,0,0,.6)] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              style={{ background: "var(--sb-accent-gold)" }}
            >
              <Play className="size-3.5 fill-current sm:size-6" aria-hidden="true" />
              <span className="hidden sm:inline">Play</span>
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => toggleFavorite(game.gameId)}
          aria-pressed={favorited}
          aria-label={favorited ? `Remove ${game.gameName} from favorites` : `Add ${game.gameName} to favorites`}
          className="absolute right-1.5 top-1.5 z-10 flex size-6 items-center justify-center rounded-full bg-black/45 outline-none backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)] sm:right-3 sm:top-3 sm:size-9"
        >
          <Heart className={`size-3 sm:size-4.5 ${favorited ? "fill-red-500 text-red-500" : "text-white"}`} aria-hidden="true" />
        </button>
      </div>

      {/* Simulated social-proof indicator, not a real live count — see
          useLivePlayingCount.ts. aria-hidden: decorative flourish, not
          information a screen reader user needs. */}
      {showName && (
        <p className="truncate px-0.5 text-xs font-bold text-[color:var(--sb-text-primary)] sm:text-sm" title={game.gameName}>
          {game.gameName}
        </p>
      )}
      <p className="flex items-center gap-1 px-0.5 text-[10px] font-semibold sm:gap-1.5 sm:text-xs" aria-hidden="true">
        <span className="relative flex size-1.5 sm:size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[color:var(--brand-green-text)] opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-[color:var(--brand-green-text)] sm:size-2" />
        </span>
        <span style={{ color: "var(--sb-text-primary)" }}>{playingCount.toLocaleString()}</span>
        <span style={{ color: "var(--sb-text-secondary)" }}>Playing</span>
        {game.provider?.name && (
          <span className="ml-auto max-w-[45%] truncate text-[9px] font-medium uppercase tracking-wide sm:text-[10px]" style={{ color: "var(--sb-text-secondary)" }}>
            {game.provider.name}
          </span>
        )}
      </p>
    </div>
  )
}
