import { createFileRoute } from "@tanstack/react-router"
import { LandingHeader } from "@/components/landing/LandingHeader"
import { LandingSidebar } from "@/components/landing/LandingSidebar"
import { BottomNavBar } from "@/components/dashboard-shell/BottomNavBar"
import { MOBILE_NAV_ITEMS } from "@/data/dashboardShell"
import { HeroCarousel } from "@/components/HeroCarousel/HeroCarousel"
import { ProviderLogoCarousel } from "@/components/shared/ProviderLogoCarousel"
import { TrendingGamesRow } from "@/components/landing/TrendingGamesRow"
import { CategoryGameRows } from "@/components/landing/CategoryGameRows"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"
import { LandingFooter } from "@/components/landing/LandingFooter"
import { GameCatalogSection } from "@/features/games/GameCatalogSection"

export const Route = createFileRoute("/")({
  component: LandingPage,
})

/**
 * Hero → real provider strip → per-category quick-glance rows → the full
 * searchable catalog → footer. Every game/provider/category shown here
 * comes from useCategories()/useGames()/useProviders() against the real
 * backend — no hardcoded marketing fixtures, no fake sports-odds carousel
 * (there's no sportsbook API in this backend to back one with real data).
 * What you see here before logging in is the same catalog you get after.
 * LandingSidebar is fixed (desktop only, see its own doc comment for the
 * header-height offset); the `lg:pl-44` below reserves its width in normal
 * flow so hero/sections/footer never render underneath it. Below 1024px,
 * LandingSidebar hides and BottomNavBar (MOBILE_NAV_ITEMS, same
 * component as dashboard.tsx) takes over as primary navigation — the
 * `pb-24` on this wrapper keeps the floating bar from covering the footer.
 */
function LandingPage() {
  return (
    <div className="landing-theme">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <LandingHeader />
      <LandingSidebar />
      <div className="pb-24 lg:pb-0 lg:pl-24">
        <main id="main-content">
          <HeroCarousel />
          <SectionContainer ariaLabel="Game providers" className="pt-[14px]! pb-[10px]!">
            <ProviderLogoCarousel />
          </SectionContainer>
          <SectionContainer ariaLabel="Trending games" className="pt-[6px]! pb-[14px]!">
            <TrendingGamesRow />
          </SectionContainer>
          <SectionContainer ariaLabel="Browse games by type">
            <CategoryGameRows />
          </SectionContainer>
          <SectionContainer id="trending" ariaLabel="Game catalog" className="py-8!">
            <GameCatalogSection showCategoryTabs />
          </SectionContainer>
        </main>
        <LandingFooter />
      </div>
      <BottomNavBar items={MOBILE_NAV_ITEMS} />
    </div>
  )
}
