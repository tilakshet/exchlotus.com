import { useNavigate } from "@tanstack/react-router"
import { Link } from "@tanstack/react-router"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { Bell, Plus, Wallet } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useWallet } from "@/hooks/useWallet"
import { useProfile } from "@/hooks/useProfile"
import { useAppDispatch, useAppSelector } from "@/store"
import { notificationMarkedRead } from "@/store/notificationSlice"
import { Logo } from "@/components/shared/Logo"
import { UserAvatar } from "@/components/shared/UserAvatar"
import { NavSearchBar } from "@/components/shared/NavSearchBar"

/**
 * Top bar for the /dashboard shell — same `--landing-*` tokens/treatment as
 * LandingHeader (solid blurred bg, gold accents, landing-card dropdowns) so
 * the dashboard and public site read as one product, not two. Wallet
 * balance, notifications, and profile are always visible here on every
 * breakpoint (mobile included) — primary page navigation instead lives in
 * BottomNavBar.tsx below 1024px (see dashboard.tsx/dashboard.account.tsx),
 * not a hamburger drawer. Theme toggle lives in Sidebar.tsx on desktop
 * (≥1024px) and inside ProfileChip's dropdown for mobile — not standalone
 * on the navbar, which stays free for wallet/notifications/profile only.
 * Search (NavSearchBar) is desktop-only, same as LandingHeader.
 */
export function TopNavbar() {
    const { isAuthenticated } = useAuth()

    return (
        <header className="mj-panel border-b sticky top-0 z-40 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-[#4CC73C]/55 after:to-transparent flex min-h-[60px] items-center gap-[12px] px-[12px] py-[8px] max-[359px]:gap-[6px] max-[359px]:px-[8px] text-(--landing-text-primary) sm:min-h-[73px] sm:gap-[16px] sm:px-[20px]">
            <Link
                to={isAuthenticated ? "/dashboard" : "/"}
                className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
            >
                <Logo heightClass="h-[22px] min-[360px]:h-[26px] sm:h-[34px]" />
            </Link>

            <NavSearchBar />

            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5 lg:ml-0">
                {isAuthenticated ? (
                    <>
                        <WalletChip />
                        <DepositButton />
                        <NotificationBell />
                        <ProfileChip />
                    </>
                ) : (
                    <LoggedOutActions />
                )}
            </div>
        </header>
    )
}

function LoggedOutActions() {
    return (
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <Link
                to="/login"
                search={{ view: "register" }}
                className="landing-cta-green flex h-[34px] items-center justify-center gap-1.5 rounded-[8px] px-[14px] max-[359px]:px-[9px] text-[13px] font-bold outline-none sm:h-[40px] sm:rounded-(--landing-radius-sm) sm:text-sm sm:font-black focus-visible:ring-2 focus-visible:ring-(--landing-text-primary) sm:px-[26px]"
            >
                Sign Up
            </Link>
            <Link
                to="/login"
                className="border border-[#4A4A4A] bg-white/5 text-(--landing-text-primary) transition-colors hover:bg-white/10 flex h-[34px] items-center justify-center gap-1.5 rounded-[8px] px-[14px] max-[359px]:px-[9px] text-[13px] font-bold outline-none sm:h-[40px] sm:rounded-(--landing-radius-sm) sm:text-sm sm:font-black focus-visible:ring-2 focus-visible:ring-(--landing-text-primary) sm:px-[26px]"
            >
                Login
            </Link>
        </div>
    )
}

export function WalletChip() {
    const { data: wallet, isLoading: walletLoading } = useWallet()
    return (
        <div className="group relative">
            {/* Decorative multi-color ring, hidden until hover — bleeds past the
                pill's edge via -inset-0.5 + blur, sits behind it via -z-10. */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-0.5 -z-10 rounded-(--landing-radius-full) bg-gradient-to-r from-(--landing-gold) via-(--landing-purple) to-(--landing-emerald) opacity-0 blur-[3px] transition-opacity duration-300 group-hover:opacity-90"
            />
            <Link
                to="/dashboard/account/deposit"
                aria-label="Open deposit page"
                className="flex items-center gap-2 rounded-[10px] border border-[#2B2B2B] bg-(--landing-bg-1) py-[8px] pr-[14px] pl-[12px] text-sm font-bold tabular-nums text-(--landing-text-primary) outline-none transition-colors duration-150 hover:border-white/25 focus-visible:ring-2 focus-visible:ring-(--landing-gold) sm:text-base"
            >
                <span className="flex items-center gap-2.5 sm:gap-3">
                    <Wallet
                        className="size-[20px] shrink-0 text-(--landing-gold-text) sm:size-[22px]"
                        aria-hidden="true"
                        strokeWidth={2}
                    />
                    {walletLoading || !wallet ? (
                        <span className="inline-block h-4 w-14 animate-pulse rounded bg-(--landing-border-strong)" aria-label="Loading wallet balance" />
                    ) : (
                        <span aria-label={`Wallet balance ${wallet.balance.toLocaleString("en-IN")} rupees`} className="whitespace-nowrap">
                            ₹{wallet.balance.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    )}
                </span>
            </Link>
        </div>
    )
}

/** Primary deposit CTA — links to the existing deposit route. */
export function DepositButton() {
    return (
        <Link
            to="/dashboard/account/deposit"
            className="landing-cta-green flex max-[359px]:hidden h-10 items-center justify-center gap-1.5 rounded-[10px] px-3.5 text-sm font-black outline-none focus-visible:ring-2 focus-visible:ring-(--landing-text-primary) sm:h-11 sm:px-[20px]"
        >
            <Plus className="size-[16px]" aria-hidden="true" strokeWidth={3} />
            <span className="hidden min-[420px]:inline">Deposit</span>
            <span className="sr-only min-[420px]:hidden">Deposit</span>
        </Link>
    )
}

/** Real unread count from the socket-fed notification store — not a fabricated badge number. */
export function NotificationBell() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const items = useAppSelector((s) => s.notifications.items)
    const unread = items.filter((n) => !n.read).length

    function handleSelect(notification: (typeof items)[number]) {
        dispatch(notificationMarkedRead(notification.id))
        if (notification.link) navigate({ to: notification.link as "/dashboard" })
    }

    return (
        <DropdownMenuPrimitive.Root>
            <DropdownMenuPrimitive.Trigger asChild>
                <button
                    type="button"
                    aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
                    className="mj-icon-btn relative flex size-10 items-center justify-center rounded-[10px] text-(--landing-text-primary) outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold) sm:size-11"
                >
                    <Bell className="size-[20px]" aria-hidden="true" strokeWidth={2} />
                    {unread > 0 && (
                        <span
                            className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-(--landing-gold) text-[10px] font-bold text-(--landing-gold-fg)"
                        >
                            {unread > 9 ? "9+" : unread}
                        </span>
                    )}
                </button>
            </DropdownMenuPrimitive.Trigger>
            <DropdownMenuPrimitive.Portal>
                <DropdownMenuPrimitive.Content
                    align="end"
                    sideOffset={10}
                    className="mj-menu z-50 max-h-96 w-80 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-(--landing-radius-md) p-2 text-sm text-(--landing-text-primary)"
                >
                    {items.length === 0 ? (
                        <p className="px-3 py-6 text-center text-(--landing-text-secondary)">No notifications yet</p>
                    ) : (
                        items.map((n) => (
                            <DropdownMenuPrimitive.Item
                                key={n.id}
                                onSelect={() => handleSelect(n)}
                                className={`flex flex-col gap-0.5 rounded-(--landing-radius-sm) px-3 py-2.5 outline-none data-highlighted:bg-(--landing-hover-tint) ${n.link ? "cursor-pointer" : "cursor-default"}`}
                            >
                                <span className={n.read ? "text-(--landing-text-secondary)" : "font-semibold"}>{n.message}</span>
                                <span className="text-xs text-(--landing-text-secondary)">{new Date(n.createdAt).toLocaleString()}</span>
                            </DropdownMenuPrimitive.Item>
                        ))
                    )}
                </DropdownMenuPrimitive.Content>
            </DropdownMenuPrimitive.Portal>
        </DropdownMenuPrimitive.Root>
    )
}

// No dropdown here (My Account/Log out used to live in one) — a direct
// link straight to the account page, since Log out now lives as its own
// row in Sidebar.tsx instead.
export function ProfileChip() {
    const { user } = useAuth()
    const { data: profile } = useProfile()
    if (!user) return null

    // box-shadow glow instead of a scale transform — scaling the hit target
    // itself shifts its own hover boundary mid-transition, which can
    // retrigger the hover state repeatedly near the edge (looks like the
    // ring "running" on a loop). box-shadow is purely visual and never
    // affects hit-testing, so it can't do that.
    return (
        <Link
            to="/dashboard/account"
            aria-label="My Account"
            className="flex items-center rounded-full border border-[#2B2B2B] p-[2px] outline-none transition-colors duration-150 hover:border-white/30 focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
        >
            <UserAvatar sizeClassName="size-[32px] sm:size-9" background="var(--landing-gold)" color="var(--landing-gold-fg)" className="" gender={profile?.gender} />
        </Link>
    )
}
