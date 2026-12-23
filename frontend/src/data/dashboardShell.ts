import type { LucideIcon } from "lucide-react"
import { Building2, Coins, Crown, Dices, Gift, Home, LifeBuoy, User, Wallet } from "lucide-react"

export interface DashboardNavItem {
  id: string
  label: string
  to: string
  icon: LucideIcon
  /** Icon chip accent — a distinct color per item instead of every row sharing one flat treatment. Only the theme's two accents (green/purple), no other hues. */
  color: string
}

/**
 * The core sections, shown everywhere navigation appears: desktop Sidebar,
 * the mobile BottomNavBar (dashboard.tsx, and the landing page's
 * routes/index.tsx), and the public landing page's own desktop sidebar
 * (LandingSidebar.tsx) — deliberately static, not derived from
 * Category rows, because "Casino" is a navigation grouping,
 * not categories themselves (see src/lib/categoryGroups.ts for how real
 * categories map into each). "Providers" links to the real, backend-synced
 * provider list (see useProviders()/CatalogProvidersPage).
 */
export const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = [
  { id: "home", label: "Home", to: "/dashboard", icon: Home, color: "var(--sb-accent-gold)" },
  { id: "casino", label: "Casino", to: "/dashboard/casino", icon: Dices, color: "var(--sb-accent-purple)" },
  { id: "providers", label: "Providers", to: "/dashboard/providers", icon: Building2, color: "var(--sb-accent-gold)" },
]

/**
 * Desktop-sidebar-only additions (Sidebar.tsx) — kept out of
 * DASHBOARD_NAV_ITEMS above so the mobile BottomNavBar's compact floating
 * pill (sized for ~4 icons) doesn't get overcrowded, and the landing
 * page's sidebar stays unchanged. Support routes into the real ticket
 * feature (dashboard.account.support.tsx). Refer & Earn routes to its own
 * page (dashboard.refer-earn.tsx) — a real referral code/link a player can
 * share, earning bonus coins when a friend joins and again on that friend's
 * first deposit. Bonus routes to the bonus wallet page (dashboard.bonus.tsx)
 * — coin balance, conversion to playable balance, and transaction history.
 */
export const SIDEBAR_EXTRA_NAV_ITEMS: DashboardNavItem[] = [
  { id: "loyalty", label: "Loyalty", to: "/dashboard/account/loyalty", icon: Crown, color: "var(--sb-accent-purple)" },
  { id: "support", label: "Support", to: "/dashboard/account/support", icon: LifeBuoy, color: "var(--sb-accent-gold)" },
  { id: "refer-earn", label: "Refer & Earn", to: "/dashboard/refer-earn", icon: Gift, color: "var(--brand-green)" },
  { id: "bonus", label: "Bonus", to: "/dashboard/bonus", icon: Coins, color: "var(--sb-accent-gold)" },
]

/**
 * Mobile bottom bar (BottomNavBar.tsx) — the five things a player reaches for
 * most: browse, play, add money, rewards, account. Deposit is the centre,
 * emphasised tab. Separate from DASHBOARD_NAV_ITEMS above (the desktop rails)
 * on purpose: a phone bar fits five tabs, the rails list Providers too — and
 * Providers/Live Casino stay one tap away in the page footer. Account-gated
 * pages (Deposit, Profile) send logged-out visitors to /login; Bonus shows its
 * own sign-in prompt.
 */
export const MOBILE_NAV_ITEMS = [
  { to: "/dashboard", label: "Home", icon: Home, exact: true },
  { to: "/dashboard/casino", label: "Casino", icon: Dices, exact: false },
  { to: "/dashboard/account/deposit", label: "Deposit", icon: Wallet, exact: false, highlight: true },
  { to: "/dashboard/bonus", label: "Bonus", icon: Coins, exact: false },
  { to: "/dashboard/account/profile", label: "Profile", icon: User, exact: false },
]
