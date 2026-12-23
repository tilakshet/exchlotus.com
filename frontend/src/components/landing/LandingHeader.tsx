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
      <div className="flex min-h-[60px] items-center gap-[12px] px-[12px] py-[8px] max-[359px]:gap-[6px] max-[359px]:px-[8px] sm:min-h-[72px] sm:gap-4 sm:px-[20px]">
        <Link
          to="/"
          aria-label="exchlotus home"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group rounded-sm px-1 outline-none transition-transform duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
        >
          <Logo heightClass="h-[22px] min-[360px]:h-[26px] sm:h-[34px]" />
        </Link>

        <NavSearchBar />

        <div className="ml-auto flex shrink-0 items-center justify-end gap-[8px] sm:gap-3 lg:ml-0">
          {isAuthenticated ? (
            <ProfileMenu />
          ) : (
            <>
              <Link
                to="/login"
                search={{ view: "register" }}
                className="landing-cta-green shrink-0 whitespace-nowrap inline-flex h-[34px] items-center rounded-[8px] px-[14px] max-[359px]:px-[9px] text-[13px] font-bold sm:h-[40px] sm:rounded-(--landing-radius-sm) sm:px-[26px] sm:text-sm sm:font-black outline-none focus-visible:ring-2 focus-visible:ring-(--landing-text-primary)"
              >
                Sign Up
              </Link>
              <Link
                to="/login"
                search={{ view: "login" }}
                className="shrink-0 border border-[#4A4A4A] bg-white/5 text-(--landing-text-primary) transition-colors hover:bg-white/10 whitespace-nowrap inline-flex h-[34px] items-center rounded-[8px] px-[14px] max-[359px]:px-[9px] text-[13px] font-bold sm:h-[40px] sm:rounded-(--landing-radius-sm) sm:px-[26px] sm:text-sm sm:font-black outline-none focus-visible:ring-2 focus-visible:ring-(--landing-text-primary)"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-[#4CC73C]/55 to-transparent" />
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
        className="flex items-center rounded-full border border-[#2B2B2B] p-[2px] outline-none transition-colors duration-150 hover:border-white/30 focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
      >
        <UserAvatar sizeClassName="size-[32px] sm:size-9" background="var(--landing-gold)" color="var(--landing-gold-fg)" className="" gender={profile?.gender} />
      </Link>
    </div>
  )
}
