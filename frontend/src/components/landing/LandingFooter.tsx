import { Link } from "@tanstack/react-router"
import { FaDiscord, FaInstagram, FaTelegram, FaXTwitter } from "react-icons/fa6"
import { socialLinks, type SocialId } from "@/data/landing"
import { Logo } from "@/components/shared/Logo"

// Account links go through real pages that redirect logged-out visitors to
// /login (see dashboard.account.tsx's beforeLoad guard) — not dead links.
const columns = [
  {
    title: "Games",
    links: [
      { label: "Casino", to: "/dashboard/casino" },
      { label: "Live Casino", to: "/dashboard/live-casino" },
      { label: "Providers", to: "/dashboard/providers" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Wallet", to: "/dashboard/account" },
      { label: "Deposit", to: "/dashboard/account/deposit" },
      { label: "Withdraw", to: "/dashboard/account/withdraw" },
      { label: "Transactions", to: "/dashboard/account/history" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", to: "/help-center" },
      { label: "FAQ", to: "/faq" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Responsible Gaming", to: "/responsible-gaming" },
    ],
  },
] as const

const socialIcon: Record<SocialId, typeof FaTelegram> = {
  telegram: FaTelegram,
  x: FaXTwitter,
  instagram: FaInstagram,
  discord: FaDiscord,
}

export function LandingFooter() {
  // Only channels that are actually configured (VITE_SOCIAL_*_URL) are shown.
  const socials = socialLinks.filter((s) => s.href)

  return (
    <footer className="border-t border-white/10 bg-(--landing-bg-1) px-[16px] pt-10 pb-[24px] sm:px-[24px] lg:px-[32px]">
      <div className="mx-auto grid max-w-7xl gap-x-[32px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            to="/"
            aria-label="exchlotus home"
            onClick={() => window.scrollTo({ top: 0 })}
            className="inline-flex w-fit rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
          >
            <Logo heightClass="h-12" />
          </Link>
          <p className="mt-[12px] max-w-xs text-sm text-(--landing-text-secondary)">
            Slots, crash games, card games and live casino, played from one wallet.
          </p>
          {socials.length > 0 && (
            <ul className="mt-[16px] flex gap-[8px]">
              {socials.map((social) => {
                const Icon = socialIcon[social.id]
                return (
                  <li key={social.id}>
                    <a
                      href={social.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="flex size-9 items-center justify-center rounded-[8px] border border-white/10 text-(--landing-text-secondary) outline-none transition-colors hover:border-white/30 hover:text-(--landing-text-primary) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                    >
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Two columns side by side on phones, one per grid track on desktop. */}
        <div className="grid grid-cols-2 gap-x-[24px] gap-y-[28px] sm:col-span-2 sm:grid-cols-4 lg:col-span-4">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-semibold tracking-[0.08em] text-(--landing-text-primary) uppercase">{col.title}</h3>
              <ul className="mt-[12px] flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="rounded-sm text-sm text-(--landing-text-secondary) outline-none transition-colors hover:text-(--landing-text-primary) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl gap-[16px] border-t border-white/10 pt-[24px] text-xs text-(--landing-text-muted) lg:grid-cols-[1fr_auto] lg:items-start lg:gap-x-[40px]">
        <div className="flex flex-col gap-[10px]">
          <p>
            <span className="font-semibold text-(--landing-text-secondary)">Payments.</span> Deposits by UPI. Withdrawals by bank
            transfer to your registered account, after review.
          </p>
          <p className="flex items-start gap-[10px]">
            <span className="mt-px inline-flex h-[20px] shrink-0 items-center rounded-[4px] border border-(--landing-gold)/60 px-[6px] text-[11px] font-bold text-(--landing-gold)">
              18+
            </span>
            <span className="max-w-3xl">
              You must be 18 or older to play. Gambling can be addictive; play within your means.{" "}
              <Link to="/responsible-gaming" className="underline underline-offset-2 hover:text-(--landing-text-primary)">
                Responsible gaming
              </Link>
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[8px] lg:justify-end">
          <Link to="/terms" className="rounded-sm underline underline-offset-2 hover:text-(--landing-text-primary)">
            Terms &amp; Conditions
          </Link>
          <Link to="/privacy" className="rounded-sm underline underline-offset-2 hover:text-(--landing-text-primary)">
            Privacy Policy
          </Link>
          <p>© {new Date().getFullYear()} EXCHLOTUS</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
            className="rounded-sm text-(--landing-text-secondary) underline underline-offset-2 outline-none hover:text-(--landing-text-primary) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
