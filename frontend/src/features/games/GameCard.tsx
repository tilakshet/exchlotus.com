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
  slots: { icon: Dices, from: "#0D3A0A", to: "#7BE06C" },
  "live-casino": { icon: Spade, from: "#2e2118", to: "#22D3C5" },
  "crash-games": { icon: Rocket, from: "#0D3A0A", to: "#7BE06C" },
  "table-games": { icon: Gem, from: "#064e3b", to: "#34d399" },
}
const fallbackArt = { icon: Dices, from: "#0A0A0A", to: "#4CC73C" }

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
      <div className="relative aspect-[2/3] overflow-hidden rounded-[8px] border border-white/10 bg-[color:var(--sb-content-bg)] shadow-[0_6px_14px_-8px_rgb(0_0_0/80%)] transition-colors duration-200 group-hover:border-white/30 sm:rounded-[12px]">
        {/* Live indicator badge — small pulsing green dot pinned to the
            card's top-left corner, same ping+dot treatment as the "N
            Playing" badge below (useLivePlayingCount.ts). Derived from the
            game's own real category via isLiveCasinoCategory, not a
            caller-supplied flag, so it only ever appears on actual live
            dealer games (baccarat, roulette, andar bahar, ...) — never on
            Casino/slots/crash games, in any row this card renders in. */}
        {isLive && (
          <span aria-hidden="true" className="absolute left-1.5 top-1.5 z-10 flex size-2 sm:left-3 sm:top-3 sm:size-2.5">
            <span className="relative inline-flex size-2 rounded-full bg-[color:var(--brand-green-text)] sm:size-2.5" />
          </span>
        )}

        {/* Styled placeholder is ALWAYS rendered underneath the banner, so a
            slow, blank or failed image never leaves an empty dark box — the
            image simply fades in on top of it once it has really loaded. */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#171717]">
          <ArtIcon className="size-12 text-white/15 sm:size-16" aria-hidden="true" strokeWidth={1.4} />
        </div>

        {hasBanner && (
          <>
            {/* Blurred copy of the same artwork fills any space the full image doesn't cover, so
                images of a slightly different shape are shown whole (never cropped) without bars. */}
            <img
              src={game.bannerUrl!}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className={`absolute inset-0 size-full scale-110 object-cover opacity-60 blur-xl transition-opacity duration-500 ${imgLoaded ? "opacity-60" : "opacity-0"}`}
            />
            <img
              src={game.bannerUrl!}
              alt={game.gameName}
              loading="lazy"
              className={`absolute inset-0 size-full object-contain transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.03] ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgFailed(true)}
            />
          </>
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
            className="absolute inset-0 flex items-center justify-center bg-[#0A0A0A]/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            <span
              className="flex items-center gap-1 rounded-[8px] px-2.5 py-1.5 text-xs font-bold text-[color:var(--sb-accent-gold-fg)] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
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
          className="absolute right-1.5 top-1.5 z-10 flex size-6 items-center justify-center rounded-[8px] bg-[#0A0A0A]/60 outline-none transition-colors hover:bg-[#0A0A0A]/90 focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)] sm:right-3 sm:top-3 sm:size-9"
        >
          <Heart className={`size-3 sm:size-4.5 ${favorited ? "fill-[#4CC73C] text-[#4CC73C]" : "text-[#F5F5F5]"}`} aria-hidden="true" />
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
