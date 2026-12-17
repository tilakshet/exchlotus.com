import { Link, useNavigate } from "@tanstack/react-router"
import { LogOut } from "lucide-react"
import { DASHBOARD_NAV_ITEMS, SIDEBAR_EXTRA_NAV_ITEMS, type DashboardNavItem } from "@/data/dashboardShell"
import { useAuth } from "@/hooks/useAuth"
import { RailTooltip } from "@/components/shared/RailTooltip"

function NavRow({ item }: { item: DashboardNavItem }) {
  return (
    <RailTooltip label={item.label}>
      <Link
        to={item.to}
        aria-label={item.label}
        activeOptions={{ exact: item.to === "/dashboard" }}
        className="group relative flex min-h-13 items-center justify-center rounded-full py-1 text-[color:var(--sb-text-secondary)] outline-none transition-colors duration-200 hover:bg-[color:var(--sb-accent-gold)]/8 hover:text-[color:var(--sb-accent-gold)] focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)] data-[status=active]:bg-gradient-to-r data-[status=active]:from-[color:var(--brand-gold)]/35 data-[status=active]:via-[color:var(--brand-purple)]/20 data-[status=active]:to-transparent data-[status=active]:text-white"
      >
        {/* Left accent bar, only on the active row. */}
        <span
          aria-hidden="true"
          className="absolute inset-y-1.5 left-0 w-1 scale-y-0 rounded-full bg-[color:var(--sb-accent-gold)] transition-transform duration-200 group-data-[status=active]:scale-y-100"
        />
        {/* Round chip notched like a casino chip's edge (dashed inner ring). */}
        <span aria-hidden="true" className="relative flex size-11 shrink-0 items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 -z-10 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70 group-data-[status=active]:opacity-90"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--sb-accent-gold) 55%, transparent), transparent 70%)" }}
          />
          <span
            className="relative flex size-11 items-center justify-center rounded-full bg-[color:var(--landing-glass)] transition-all duration-200 group-hover:scale-105 group-data-[status=active]:bg-gradient-to-br group-data-[status=active]:from-[#7ddc57] group-data-[status=active]:to-[#26861a] group-data-[status=active]:text-[color:var(--brand-ink)] group-data-[status=active]:shadow-[0_0_22px_#4fb82c] group-hover:text-[color:var(--brand-green-text)]"
            style={{ boxShadow: "inset 0 0 0 1.5px var(--sb-border)" }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-[3px] rounded-full border border-dashed opacity-50 transition-colors duration-200 group-hover:opacity-90 group-data-[status=active]:opacity-90"
              style={{ borderColor: "var(--sb-border)" }}
            />
            <item.icon className="relative size-6.5" strokeWidth={2} aria-hidden="true" />
          </span>
        </span>
      </Link>
    </RailTooltip>
  )
}

/** Same visual treatment as NavRow above, but a button (it performs an action, not a route). */
function LogoutRow({ onClick }: { onClick: () => void }) {
  return (
    <RailTooltip label="Log out">
      <button
        type="button"
        onClick={onClick}
        aria-label="Log out"
        className="group relative flex min-h-13 w-full items-center justify-center rounded-[var(--sb-radius-md)] py-1.5 text-[color:var(--sb-text-secondary)] outline-none transition-colors duration-200 hover:bg-red-500/10 hover:text-red-400 focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)]"
      >
        <span aria-hidden="true" className="relative flex size-11 shrink-0 items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 -z-10 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, #ef4444 55%, transparent), transparent 70%)" }}
          />
          <span
            className="relative flex size-11 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105"
            style={{ background: "var(--landing-glass)", boxShadow: "inset 0 0 0 1.5px var(--sb-border)" }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-[3px] rounded-full border border-dashed opacity-50 transition-colors duration-200 group-hover:opacity-90"
              style={{ borderColor: "var(--sb-border)" }}
            />
            <LogOut className="relative size-6.5" strokeWidth={2} aria-hidden="true" />
          </span>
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
      className="fixed top-[104px] left-2 bottom-3 z-30 hidden w-20 flex-col gap-1 overflow-hidden rounded-[36px] border-[3px] border-white/35 shadow-[0_0_18px_rgb(255_255_255/18%),0_4px_28px_rgb(0_0_0/55%)] bg-gradient-to-b from-[#0d2a0d] via-[#0c130c] to-[#060906] px-2 py-5 scrollbar-none lg:flex"
    >
      <div className="scrollbar-none flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto">
        {DASHBOARD_NAV_ITEMS.map((item) => (
          <NavRow key={item.id} item={item} />
        ))}

        <div className="my-2 border-t border-[color:var(--sb-border)]" />

        {SIDEBAR_EXTRA_NAV_ITEMS.map((item) => (
          <NavRow key={item.id} item={item} />
        ))}
      </div>

      <div className="shrink-0 border-t border-[color:var(--sb-border)] pt-1">
        <LogoutRow onClick={handleLogout} />
      </div>
    </nav>
  )
}
