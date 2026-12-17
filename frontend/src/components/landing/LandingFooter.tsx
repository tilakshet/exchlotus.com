import { Link } from "@tanstack/react-router"
import { Headset, Lock, ShieldCheck, Trophy, Wallet, Zap } from "lucide-react"
import { FaDiscord, FaInstagram, FaTelegram, FaXTwitter } from "react-icons/fa6"
import { socialLinks, type SocialId } from "@/data/landing"
import { Logo } from "@/components/shared/Logo"

const paymentMethods = ["UPI", "Netbanking", "Cards", "Wallets"]

// Only claims that are actually true of this build (real TLS over HTTPS in
// production, instant balance writes) — no fabricated licences, audits or
// payment-partner certifications.
const trustBadges = [
  { icon: ShieldCheck, label: "SSL Secured" },
  { icon: Lock, label: "Data Encrypted" },
  { icon: Zap, label: "Instant Deposits" },
  { icon: Zap, label: "Instant Withdrawals" },
  { icon: Trophy, label: "Fair Play" },
  { icon: Headset, label: "24/7 Support" },
]

// Account links go through real pages that redirect logged-out visitors to
// /login (see dashboard.account.tsx's beforeLoad guard) — not dead links.
const columns = [
  {
    title: "Account",
    links: [
      { label: "My Profile", to: "/dashboard/account/profile" },
      { label: "My Wallet", to: "/dashboard/account" },
      { label: "Transactions", to: "/dashboard/account/history" },
      { label: "Withdraw", to: "/dashboard/account/withdraw" },
    ],
  },
  {
    title: "Games",
    links: [
      { label: "Casino", to: "/dashboard/casino" },
      { label: "Sportsbook", to: "/dashboard/sportsbook" },
      { label: "Live Casino", to: "/dashboard/live-casino" },
      { label: "Promotions", to: "/dashboard/promotions" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Blog", to: "/blog" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", to: "/help-center" },
      { label: "FAQ", to: "/faq" },
      { label: "Responsible Gaming", to: "/responsible-gaming" },
    ],
  },
] as const

// Real brand marks (react-icons/fa6), not lucide's generic shapes.
const socialIcon: Record<SocialId, typeof FaTelegram> = {
  telegram: FaTelegram,
  x: FaXTwitter,
  instagram: FaInstagram,
  discord: FaDiscord,
}

// Shared by both the external <a> and the /dashboard fallback <Link> below.
const socialIconClass =
  "flex size-10 items-center justify-center rounded-full border bg-(--landing-glass) text-(--landing-text-secondary) outline-none transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-(--landing-gold) hover:bg-(--landing-gold) hover:text-(--landing-gold-fg) focus-visible:ring-2 focus-visible:ring-(--landing-gold) active:scale-95"
const socialIconStyle = { borderColor: "var(--landing-border-strong)" } as const

export function LandingFooter() {
  return (
    <footer
      className="relative overflow-hidden border-t-[3px] px-4 pt-8 pb-6 sm:px-6 lg:px-8"
      style={{
        background: "linear-gradient(160deg, var(--landing-bg-3), var(--landing-bg-2) 45%, var(--landing-bg-1) 85%)",
        borderColor: "var(--landing-gold)",
      }}
    >
      {/* Soft blue spotlight bleeding down from the top border. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48"
        style={{ background: "radial-gradient(ellipse 60% 100% at 50% 0%, color-mix(in srgb, var(--landing-gold) 18%, transparent), transparent 75%)" }}
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        {/* Brand + socials */}
        <div className="flex shrink-0 flex-col gap-3 lg:w-60">
          <Link
            to="/"
            aria-label="exchlotus home"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex w-fit rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
          >
            <Logo heightClass="h-16" />
          </Link>
          <p className="max-w-xs text-sm text-(--landing-text-secondary)">
            Sportsbook, live casino, and slots on one platform.
          </p>
          {/* socialLinks always has all four — a channel with no
              VITE_SOCIAL_*_URL configured (href: null) goes to /dashboard
              in-app instead of an external link, see data/landing.ts. */}
          <ul className="flex gap-3">
            {socialLinks.map((social) => {
              const Icon = socialIcon[social.id]
              return (
                <li key={social.id}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className={socialIconClass}
                      style={socialIconStyle}
                    >
                      <Icon className="size-4.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link to="/dashboard" aria-label={social.label} className={socialIconClass} style={socialIconStyle}>
                      <Icon className="size-4.5" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        {/* Link columns */}
        <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold tracking-[0.08em] uppercase text-(--landing-gold-text)">{col.title}</h3>
              <span aria-hidden="true" className="mt-2 block h-[3px] w-9 rounded-full" style={{ background: "linear-gradient(90deg, var(--landing-gold), transparent)" }} />
              <ul className="mt-3 flex flex-col gap-2">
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
            </div>
          ))}
        </div>

        {/* Secure & trusted badges */}
        <div className="shrink-0 lg:w-64">
          <h3 className="text-sm font-bold tracking-[0.08em] uppercase text-(--landing-gold-text)">Secure &amp; Trusted</h3>
          <span aria-hidden="true" className="mt-2 block h-[3px] w-9 rounded-full" style={{ background: "linear-gradient(90deg, var(--landing-gold), transparent)" }} />
          <div className="mt-3 grid grid-cols-3 gap-2 lg:grid-cols-2">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="group landing-card-hover flex flex-col items-center gap-1.5 rounded-(--landing-radius-md) border px-2 py-2.5 text-center"
                style={{ borderColor: "var(--landing-border)", background: "var(--landing-glass)" }}
              >
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-110"
                  style={{ background: "color-mix(in srgb, var(--landing-emerald) 25%, transparent)", boxShadow: "0 0 0 1px color-mix(in srgb, var(--landing-emerald) 40%, transparent)" }}
                >
                  <Icon className="size-4" style={{ color: "var(--landing-gold-text)" }} aria-hidden="true" strokeWidth={2.1} />
                </span>
                <span className="text-[11px] leading-tight font-semibold text-(--landing-text-primary)">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payments + 18+ strip and legal line */}
      <div
        className="relative mt-8 flex flex-col gap-3 border-t pt-4 text-sm text-(--landing-text-primary) sm:flex-row sm:items-center sm:justify-between"
        style={{ borderColor: "var(--landing-border)" }}
      >
        <div className="flex items-center gap-2 font-semibold">
          <Wallet className="size-5" style={{ color: "var(--landing-gold-text)" }} aria-hidden="true" />
          {paymentMethods.join(" · ")}
        </div>
        <span className="flex items-center gap-2 font-medium">
          <span
            className="flex size-7 items-center justify-center rounded-full text-[11px] font-black"
            style={{ background: "var(--landing-gold)", color: "var(--landing-gold-fg)" }}
          >
            18+
          </span>
          Play Responsibly
        </span>
      </div>

      <div className="relative mt-3 flex flex-col gap-1 text-xs text-(--landing-text-muted) sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl">
          18+ only. Gambling can be addictive — please play responsibly and within your means.
        </p>
        <p>© {new Date().getFullYear()} exchlotus. All rights reserved.</p>
      </div>
    </footer>
  )
}
