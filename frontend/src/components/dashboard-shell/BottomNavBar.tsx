import { Link } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"

export interface BottomNavItem {
  to: string
  label: string
  icon: LucideIcon
  exact?: boolean
  /** The one emphasised tab (Deposit): a raised filled button instead of the soft pill. */
  highlight?: boolean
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
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)", background: "#0B1A12" }}>
      <nav aria-label="Main" className="flex items-stretch border-t border-white/10 px-[4px]">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact ?? false }}
            className="group flex min-w-0 flex-1 flex-col items-center justify-end gap-[4px] px-[2px] pt-[8px] pb-[8px] text-[11px] font-medium text-[color:var(--sb-text-secondary)] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--sb-accent-gold)] data-[status=active]:text-[color:var(--brand-green-text)]"
          >
            {item.highlight ? (
              // Raised button; the ring matches the bar colour so it reads as a notch cut into the bar.
              <span className="-mt-[22px] flex size-[48px] items-center justify-center rounded-full border-[4px] border-[#0B1A12] bg-[#20D982] text-[#070D0A] transition-colors duration-150 group-active:bg-[#1BC474]">
                <item.icon className="size-[22px] shrink-0" aria-hidden="true" strokeWidth={2} />
              </span>
            ) : (
              <span className="flex h-[28px] w-[56px] items-center justify-center rounded-full transition-colors duration-150 group-data-[status=active]:bg-[#20D982]/15">
                <item.icon className="size-[22px] shrink-0" aria-hidden="true" strokeWidth={1.8} />
              </span>
            )}
            <span className={"max-w-full truncate leading-none" + (item.highlight ? " font-semibold text-[color:var(--brand-green-text)]" : "")}>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
