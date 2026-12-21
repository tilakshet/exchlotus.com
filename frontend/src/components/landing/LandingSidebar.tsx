import { Link } from "@tanstack/react-router"
import { DASHBOARD_NAV_ITEMS, SIDEBAR_EXTRA_NAV_ITEMS, type DashboardNavItem } from "@/data/dashboardShell"
import { RailTooltip } from "@/components/shared/RailTooltip"

function NavRow({ item }: { item: DashboardNavItem }) {
  return (
    <RailTooltip label={item.label}>
      <Link
        to={item.to}
        aria-label={item.label}
        activeOptions={{ exact: item.to === "/dashboard" }}
        className="group relative flex min-h-13 items-center justify-center rounded-2xl py-[4px] text-(--landing-text-secondary) outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-[12px] -left-[8px] w-[4px] scale-y-0 rounded-r-full bg-(--brand-green-text) transition-transform duration-200 group-data-[status=active]:scale-y-100"
        />
        <span className="relative flex size-11 items-center justify-center rounded-[10px] border border-transparent transition-all duration-200 group-hover:border-(--brand-green-text)/25 group-hover:bg-(--brand-green)/10 group-hover:text-(--brand-green-text) group-data-[status=active]:border-(--brand-green-text)/35 group-data-[status=active]:bg-(--brand-green)/12 group-data-[status=active]:text-(--brand-green-text)">
          <item.icon className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
        </span>
      </Link>
    </RailTooltip>
  )
}

/**
 * Fixed left rail on desktop (≥1024px), icons only (w-20) with a hover label —
 * mirrors the dashboard's Sidebar.tsx. Links point at the same real
 * /dashboard/* routes. `top` matches LandingHeader's measured height (~76px).
 * routes/index.tsx reserves the same width with `lg:pl-20`.
 */
export function LandingSidebar() {
  return (
    <nav
      aria-label="Main"
      className="mj-panel border-r fixed top-[73px] left-0 bottom-0 z-40 hidden w-20 flex-col gap-1 overflow-y-auto px-[8px] py-[12px] scrollbar-none lg:flex"
    >
      {DASHBOARD_NAV_ITEMS.map((item) => (
        <NavRow key={item.id} item={item} />
      ))}

      <div className="mx-[12px] my-[8px] h-px bg-(--brand-green-text)/15" />

      {SIDEBAR_EXTRA_NAV_ITEMS.map((item) => (
        <NavRow key={item.id} item={item} />
      ))}
    </nav>
  )
}
