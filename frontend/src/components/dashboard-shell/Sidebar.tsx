import { Link, useNavigate } from "@tanstack/react-router"
import { LogOut } from "lucide-react"
import { DASHBOARD_NAV_ITEMS, SIDEBAR_EXTRA_NAV_ITEMS, type DashboardNavItem } from "@/data/dashboardShell"
import { useAuth } from "@/hooks/useAuth"
import { RailTooltip } from "@/components/shared/RailTooltip"
import { railTone } from "@/components/shared/railTone"

function NavRow({ item, index }: { item: DashboardNavItem; index: number }) {
  return (
    <RailTooltip label={item.label}>
      <Link
        to={item.to}
        aria-label={item.label}
        activeOptions={{ exact: item.to === "/dashboard" }}
        style={{ "--tone": railTone(index) } as React.CSSProperties}
        className="group relative flex min-h-13 items-center justify-center rounded-2xl py-[4px] text-[color:var(--sb-text-secondary)] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-[12px] -left-[8px] w-[4px] scale-y-0 rounded-r-full bg-[color:var(--tone)] transition-transform duration-200 group-data-[status=active]:scale-y-100"
        />
        <span className="relative flex size-11 items-center justify-center rounded-[12px] border border-white/10 bg-white/[.06] text-[color:var(--tone)] transition-all duration-200 group-hover:-translate-y-px group-hover:bg-white/[.12] group-hover:border-[color:var(--tone)]/50 group-active:scale-95 group-data-[status=active]:border-transparent group-data-[status=active]:bg-[color:var(--tone)] group-data-[status=active]:text-[#06130A]">
          <item.icon className="size-[22px]" aria-hidden="true" />
        </span>
      </Link>
    </RailTooltip>
  )
}

/** Same treatment as NavRow, but a button (it performs an action, not a route). */
function LogoutRow({ onClick }: { onClick: () => void }) {
  return (
    <RailTooltip label="Log out">
      <button
        type="button"
        onClick={onClick}
        aria-label="Log out"
        className="group relative flex min-h-13 w-full items-center justify-center rounded-2xl py-[4px] text-[color:var(--sb-text-secondary)] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)]"
      >
        <span className="flex size-11 items-center justify-center rounded-[10px] border border-transparent transition-all duration-200 group-hover:border-red-400/30 group-hover:bg-red-500/10 group-hover:text-red-400">
          <LogOut className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
        </span>
      </button>
    </RailTooltip>
  )
}

/**
 * Fixed left rail on desktop (≥1024px) — icons only (w-20); the name of each
 * item appears in a tooltip on hover/keyboard focus (RailTooltip). `top`/`h`
 * are pinned to TopNavbar's rendered height (~76px), and dashboard.tsx /
 * routes/index.tsx reserve the same width with `lg:pl-20`. Mobile gets the
 * core items via BottomNavBar instead.
 */
export function Sidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate({ to: "/" })
  }

  return (
    <nav
      aria-label="Main"
      className="mj-panel mj-rail border-y border-r rounded-r-[24px] fixed top-[73px] left-0 bottom-0 z-30 hidden w-20 flex-col gap-1 overflow-hidden px-[8px] py-[12px] scrollbar-none lg:flex"
    >
      <div className="scrollbar-none flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto">
        {DASHBOARD_NAV_ITEMS.map((item, i) => (
          <NavRow key={item.id} item={item} index={i} />
        ))}

        <div className="mx-[12px] my-[8px] h-px bg-[color:var(--landing-gold-text)]/15" />

        {SIDEBAR_EXTRA_NAV_ITEMS.map((item, i) => (
          <NavRow key={item.id} item={item} index={DASHBOARD_NAV_ITEMS.length + i} />
        ))}
      </div>

      <div className="shrink-0 border-t border-[color:var(--sb-border)] pt-1">
        <LogoutRow onClick={handleLogout} />
      </div>
    </nav>
  )
}
