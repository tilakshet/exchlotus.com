import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowUp, Download, Landmark, ShieldCheck, Smartphone } from "lucide-react"
import { FaDiscord, FaInstagram, FaTelegram, FaXTwitter } from "react-icons/fa6"
import { socialLinks, type SocialId } from "@/data/landing"
import { Logo } from "@/components/shared/Logo"
import { useInstallApp } from "@/hooks/useInstallApp"

// Account links go through real pages that redirect logged-out visitors to
// /login (see dashboard.account.tsx's beforeLoad guard) — not dead links.
// `mobileHidden`: reachable from the phone's bottom nav / Profile tab already,
// so the phone footer keeps only the Support and Company columns.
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
    mobileHidden: true,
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

// Only what the platform really does: deposits are UPI-only, withdrawals go to
// the player's registered bank account after review, and the site is 18+.
const trust = [
  { icon: Smartphone, title: "Deposits by UPI", text: "Add funds with your UPI app." },
  { icon: Landmark, title: "Bank withdrawals", text: "Sent to your registered account, after review." },
  { icon: ShieldCheck, title: "18+ only", text: "Gambling can be addictive. Play within your means." },
] as const

const linkClass =
  "rounded-sm text-sm text-(--landing-text-secondary) outline-none transition-colors hover:text-(--landing-text-primary) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"

export function LandingFooter() {
  // Only channels that are actually configured (VITE_SOCIAL_*_URL) are shown.
  const socials = socialLinks.filter((s) => s.href)
  const { installed, canInstall, isIosSafari, install } = useInstallApp()
  const [showSteps, setShowSteps] = useState(false)

  function handleInstall() {
    if (canInstall) void install()
    else setShowSteps((v) => !v)
  }

  return (
    <footer className="border-t border-white/10 bg-(--landing-bg-1)">
      <div className="mx-auto max-w-7xl px-[16px] pt-[28px] pb-[28px] sm:px-[24px] lg:px-[32px] lg:pt-[48px] lg:pb-[40px]">
        <div className="grid gap-[28px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:gap-[64px]">
          {/* Brand */}
          <div>
            <div className="flex items-center justify-between gap-[16px] lg:flex-col lg:items-start lg:justify-start">
              <Link
                to="/"
                aria-label="exchlotus home"
                onClick={() => window.scrollTo({ top: 0 })}
                className="inline-flex w-fit rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
              >
                <Logo heightClass="h-[32px] lg:h-[40px]" />
              </Link>
              {!installed && (
                <button
                  type="button"
                  onClick={handleInstall}
                  aria-expanded={canInstall ? undefined : showSteps}
                  className="landing-cta-green inline-flex h-[40px] shrink-0 items-center gap-[8px] rounded-[10px] px-[16px] max-[359px]:px-[12px] max-[359px]:text-[13px] text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-white/70 lg:mt-[20px]"
                >
                  <Download className="size-[18px] shrink-0" aria-hidden="true" />
                  Install app
                </button>
              )}
            </div>
            {showSteps && !installed && (
              <p role="status" className="mt-[12px] rounded-[8px] border border-white/10 bg-white/5 px-[12px] py-[10px] text-xs text-(--landing-text-secondary)">
                {isIosSafari
                  ? "In Safari, tap the Share button, then “Add to Home Screen”."
                  : "Open your browser menu and choose “Install app” or “Add to Home screen”."}
              </p>
            )}
            <p className="mt-[16px] hidden max-w-xs text-sm text-(--landing-text-secondary) lg:block">
              Slots, crash games, card games and live casino, played from one wallet.
            </p>
            {socials.length > 0 && (
              <ul className="mt-[20px] flex gap-[8px]">
                {socials.map((social) => {
                  const Icon = socialIcon[social.id]
                  return (
                    <li key={social.id}>
                      <a
                        href={social.href!}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} (opens in a new tab)`}
                        className="flex size-10 items-center justify-center rounded-[10px] border border-white/10 text-(--landing-text-secondary) outline-none transition-colors hover:border-white/30 hover:text-(--landing-text-primary) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                      >
                        <Icon className="size-[18px]" aria-hidden="true" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {/* Links: phones keep Support + Company (the rest is in the bottom nav / Profile tab) */}
          <div className="grid grid-cols-2 gap-x-[24px] gap-y-[28px] lg:grid-cols-4">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className={"mobileHidden" in col ? "hidden lg:block" : undefined}>
                <span aria-hidden="true" className="mj-rule block h-[2px] w-[20px]" />
                <h3 className="mt-[12px] text-xs font-semibold tracking-[0.1em] text-(--landing-text-primary) uppercase">{col.title}</h3>
                <ul className="mt-[16px] flex flex-col gap-[12px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Facts strip: chips on phones, cards from tablet up */}
        <ul className="mt-[28px] flex flex-wrap gap-[8px] lg:mt-[44px] lg:grid lg:grid-cols-3 lg:gap-[16px]">
          {trust.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className={(i === 2 ? "hidden lg:flex " : "flex ") + "items-center gap-[8px] rounded-[10px] border border-white/10 bg-(--landing-bg-2)/40 px-[12px] py-[8px] text-xs font-medium text-(--landing-text-primary) lg:gap-[14px] lg:rounded-[12px] lg:px-[20px] lg:py-[16px] lg:text-sm"}
            >
              <span className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px] bg-(--landing-bg-2) text-(--landing-gold-text) lg:size-[40px]">
                <Icon className="size-[16px] lg:size-[20px]" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span>{title}</span>
                <span className="hidden text-xs font-normal text-(--landing-text-secondary) lg:block">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom bar */}
      <div className="mj-panel border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-[12px] px-[16px] py-[16px] text-xs text-(--landing-text-muted) sm:px-[24px] lg:flex-row lg:items-center lg:justify-between lg:gap-[24px] lg:px-[32px]">
          <p className="flex items-center gap-[10px]">
            <span className="inline-flex h-[20px] shrink-0 items-center rounded-[4px] border border-(--landing-gold)/60 px-[6px] text-[11px] font-bold text-(--landing-gold)">
              18+
            </span>
            <span>
              Play responsibly.{" "}
              <Link to="/responsible-gaming" className="underline underline-offset-2 hover:text-(--landing-text-primary)">
                Responsible gaming
              </Link>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[8px]">
            <Link to="/terms" className="rounded-sm underline underline-offset-2 hover:text-(--landing-text-primary)">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy" className="rounded-sm underline underline-offset-2 hover:text-(--landing-text-primary)">
              Privacy Policy
            </Link>
            <span>© {new Date().getFullYear()} EXCHLOTUS</span>
            <button
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="mj-icon-btn hidden size-8 items-center justify-center rounded-[8px] outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold) lg:flex"
            >
              <ArrowUp className="size-[16px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
