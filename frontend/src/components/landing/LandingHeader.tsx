import { Link } from "@tanstack/react-router"
import { useAuth } from "@/hooks/useAuth"
import { useProfile } from "@/hooks/useProfile"
import { Logo } from "@/components/shared/Logo"
import { UserAvatar } from "@/components/shared/UserAvatar"
import { NavSearchBar } from "@/components/shared/NavSearchBar"
import { DepositButton, NotificationBell, WalletChip } from "@/components/dashboard-shell/TopNavbar"

/**
 * Sticky header: logo, search (desktop only, see NavSearchBar), auth —
 * always visible at every width, no hamburger. Carries a real
 * backdrop-blurred backing at all times
 * — not just once scrolled — since it sits directly over the hero
 * carousel's own artwork/gradients, which are bright and busy enough in
 * places (gold wheel hubs, lit scenes) that a fully transparent header
 * would be hard to read against. Scrolling just deepens the same backing
 * into a fully solid bar.
 */
export function LandingHeader() {
  const { isAuthenticated } = useAuth()

  return (
    <header
      className="mj-panel border-b fixed inset-x-0 top-0 z-50"
    >
      <div className="flex items-center justify-between gap-4 px-[12px] py-[8px] sm:px-[20px]">
        <Link
          to="/"
          aria-label="exchlotus home"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group rounded-sm px-1 outline-none transition-transform duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
        >
          <Logo heightClass="h-11 sm:h-14" />
        </Link>

        <div className="ml-auto flex min-w-0 items-center justify-end gap-3">
          <NavSearchBar />

          {isAuthenticated ? (
            <ProfileMenu />
          ) : (
            <>
              <Link
                to="/login"
                search={{ view: "register" }}
                className="landing-cta-green shrink-0 whitespace-nowrap rounded-(--landing-radius-sm) px-[18px] py-2.5 text-sm font-black sm:px-[26px] outline-none focus-visible:ring-2 focus-visible:ring-(--landing-text-primary)"
              >
                Sign Up
              </Link>
              <Link
                to="/login"
                search={{ view: "login" }}
                className="landing-cta-purple shrink-0 whitespace-nowrap rounded-(--landing-radius-sm) px-[18px] py-2.5 text-sm font-black sm:px-[26px] outline-none focus-visible:ring-2 focus-visible:ring-(--landing-text-primary)"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

// No dropdown here (Dashboard/Log out used to live in one) — a direct link
// straight to the account page, same treatment as TopNavbar's ProfileChip.
// Log out lives in the dashboard sidebar (Sidebar.tsx), one click further
// in — landing/dashboard is a single unified auth session either way.
function ProfileMenu() {
  const { user } = useAuth()
  const { data: profile } = useProfile()

  if (!user) return null

  return (
    <div className="flex items-center gap-2 sm:gap-2.5">
      <WalletChip />
      <DepositButton />
      <NotificationBell />
      <Link
        to="/dashboard/account"
        aria-label="My Account"
        className="flex items-center rounded-full border border-white/10 p-[2px] outline-none transition-colors duration-150 hover:border-white/30 focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
      >
        <UserAvatar sizeClassName="size-[32px] sm:size-9" background="var(--landing-gold)" color="var(--landing-gold-fg)" className="" gender={profile?.gender} />
      </Link>
    </div>
  )
}
