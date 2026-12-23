import { Link } from "@tanstack/react-router"
import type { NavIcon } from "@/data/dashboardShell"

export interface BottomNavItem {
  to: string
  label: string
  icon: NavIcon
  exact?: boolean
}

/**
 * Mobile-only (<1024px) primary navigation — replaces the old MobileNav
 * drawer. Three call sites share this component (dashboard.tsx for the main
 * sections, dashboard.account.tsx for the account sections, and the public
 * landing page's routes/index.tsx) — the two dashboard ones are mutually
 * exclusive by route, never both mounted at once, see each layout's own
 * comment for how it decides which bar (if any) to render. Active state
 * comes from Link's own `data-status` attribute — same mechanism
 * Sidebar.tsx already relies on, no separate route-matching logic here.
 *
 * Floating pill with the active item's icon raised into its own gold badge
 * that pokes above the bar's top edge (design reference: a "notched" bottom
 * bar) — the ring around that badge is colored to match the bar's own
 * background rather than an actual clip-path/mask cutout, which fakes the
 * notch convincingly without needing per-item cutout geometry. No drawn
 * "home indicator" grabber bar below it, unlike the reference — that's
 * mockup chrome standing in for the OS's own gesture bar; drawing a second,
 * fake one under a real device's real one would look like a rendering bug.
 */
export function BottomNavBar({ items }: { items: BottomNavItem[] }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)", background: "#111111", boxShadow: "0 -8px 24px -12px rgb(0 0 0 / 55%)" }}>
      <nav aria-label="Main" className="flex items-stretch border-t border-[#2B2B2B] px-[4px]">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact ?? false }}
            className="group flex min-w-0 flex-1 flex-col items-center justify-end gap-[4px] px-[2px] pt-[8px] pb-[8px] text-[11px] font-medium text-[color:var(--sb-text-secondary)] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--sb-accent-gold)] data-[status=active]:text-[color:var(--landing-gold-text)]"
          >
            {/* The active tab's icon lifts into a raised violet circle; the ring matches the bar so it reads as a notch. */}
            <span className="flex size-[30px] items-center justify-center rounded-full border-[4px] border-transparent transition-all duration-200 ease-out group-active:scale-90 group-data-[status=active]:-mt-[24px] group-data-[status=active]:size-[50px] group-data-[status=active]:border-[#111111] group-data-[status=active]:bg-gradient-to-b group-data-[status=active]:from-[#6EDB5E] group-data-[status=active]:to-[#36A82A] group-data-[status=active]:text-[#06130A] group-data-[status=active]:shadow-[0_6px_14px_-2px_rgb(76_199_60/60%)]">
              <item.icon className="size-[22px] shrink-0" aria-hidden="true" />
            </span>
            <span className="max-w-full truncate leading-none transition-colors group-data-[status=active]:font-semibold">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
