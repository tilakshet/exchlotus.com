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
        className="group relative flex min-h-13 items-center justify-center rounded-(--landing-radius-md) py-1.5 text-(--landing-text-secondary) outline-none transition-colors duration-200 hover:bg-(--landing-gold)/8 hover:text-(--landing-gold-text) focus-visible:ring-2 focus-visible:ring-(--landing-gold) data-[status=active]:text-(--landing-gold-text)"
      >
        {/* Left accent bar, only on the active row — matches dashboard Sidebar.tsx's treatment. */}
        <span
          aria-hidden="true"
          className="absolute inset-y-1.5 left-0 w-1 scale-y-0 rounded-full bg-(--landing-gold) transition-transform duration-200 group-data-[status=active]:scale-y-100"
        />
        <span aria-hidden="true" className="relative flex size-11 shrink-0 items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 -z-10 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70 group-data-[status=active]:opacity-90"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--landing-gold) 55%, transparent), transparent 70%)" }}
          />
          <span
            className="relative flex size-11 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105"
            style={{ background: "var(--landing-glass)", boxShadow: "inset 0 0 0 1.5px var(--landing-border)" }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-[3px] rounded-full border border-dashed opacity-50 transition-colors duration-200 group-hover:opacity-90 group-data-[status=active]:opacity-90"
              style={{ borderColor: "var(--landing-border-strong)" }}
            />
            <item.icon className="relative size-6.5" strokeWidth={2} aria-hidden="true" />
          </span>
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
      className="fixed top-[104px] left-2 bottom-3 z-40 hidden w-20 flex-col gap-1 overflow-y-auto rounded-[36px] border-[3px] border-white/35 shadow-[0_0_18px_rgb(255_255_255/18%),0_4px_28px_rgb(0_0_0/55%)] bg-gradient-to-b from-[#0d2a0d] via-[#0c130c] to-[#060906] px-2 py-5 scrollbar-none lg:flex"
    >
      {DASHBOARD_NAV_ITEMS.map((item) => (
        <NavRow key={item.id} item={item} />
      ))}

      <div className="my-2 border-t border-(--landing-border)" />

      {SIDEBAR_EXTRA_NAV_ITEMS.map((item) => (
        <NavRow key={item.id} item={item} />
      ))}
    </nav>
  )
}
