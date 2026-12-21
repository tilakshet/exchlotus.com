import { useEffect, useState, type FormEvent } from "react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { BarChart3, Eye, EyeOff, KeyRound, Loader2, Lock, LogIn, Mail, Settings, ShieldCheck, type LucideIcon } from "lucide-react"
import { useAdminAuth } from "@/hooks/useAdminAuth"
import { ApiError } from "@/api/api-error"
import type { MfaChallenge } from "@/types/auth"

export const Route = createFileRoute("/login")({
  component: LoginPage,
})

function formatRemainingTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes} min ${seconds.toString().padStart(2, "0")} sec`
}

const fieldClass =
  "h-12 lg:h-14 w-full rounded-xl border border-[#D2E1F5] bg-[#EEF4FD] px-4 text-base text-[#102D59] placeholder:text-[#8CA0BE] transition-colors focus:border-[#0875D1] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#0875D1]/30"

function LoginPage() {
  const { login, verifyMfa } = useAdminAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [code, setCode] = useState("")
  const [challenge, setChallenge] = useState<MfaChallenge | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [lockoutSeconds, setLockoutSeconds] = useState(0)
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    if (lockoutSeconds <= 0) return
    const timer = window.setInterval(() => {
      setLockoutSeconds((seconds) => Math.max(0, seconds - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [lockoutSeconds])

  function handleAuthError(err: unknown, fallback: string) {
    if (err instanceof ApiError && err.status === 429) {
      const seconds = Math.max(1, Math.ceil(err.retryAfterSeconds ?? 5 * 60))
      setLockoutSeconds(seconds)
      setError(`Too many failed attempts. Try again in ${formatRemainingTime(seconds)}.`)
      return
    }
    setError(err instanceof ApiError ? err.message : fallback)
  }

  async function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const result = await login(email, password)
      if (result.mfaRequired) {
        setChallenge(result as MfaChallenge)
      } else {
        navigate({ to: "/dashboard" })
      }
    } catch (err) {
      handleAuthError(err, "Login failed")
    } finally {
      setSubmitting(false)
    }
  }

  async function handleMfaSubmit(e: FormEvent) {
    e.preventDefault()
    if (!challenge) return
    setError(null)
    setSubmitting(true)
    try {
      await verifyMfa(challenge.challengeToken, code)
      navigate({ to: "/dashboard" })
    } catch (err) {
      handleAuthError(err, "Verification failed")
    } finally {
      setSubmitting(false)
    }
  }

  const locked = lockoutSeconds > 0
  const message = locked ? `Too many failed attempts. Try again in ${formatRemainingTime(lockoutSeconds)}.` : error

  return (
    <div className="grid min-h-dvh w-full bg-[#F2F7FF] text-[#102D59] lg:grid-cols-[48fr_52fr]">
      {/* Branding side (left) */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#052B63] via-[#063D91] to-[#0875D1] text-white lg:flex lg:flex-col lg:justify-between lg:p-10 xl:px-14 xl:py-10">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full border border-white/10" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-32 bottom-10 size-[420px] rounded-full bg-[#09B8F4]/10 blur-3xl" aria-hidden="true" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <img src="/lotus.png" alt="" aria-hidden="true" className="size-14 xl:size-16" />
            <div className="leading-tight">
              <p className="text-3xl font-bold xl:text-4xl">Exchlotus</p>
              <p className="text-sm text-white/80 xl:text-base">Platform Operations Control Center</p>
            </div>
          </div>

          <h2 className="mt-8 text-4xl font-bold tracking-tight xl:text-6xl">Admin Access</h2>
          <p className="mt-3 text-lg text-white/90 xl:text-3xl">Monitor &nbsp;•&nbsp; Manage &nbsp;•&nbsp; Grow</p>
          <p className="mt-6 max-w-md text-base text-white/80 xl:text-xl">Secure access to your Exchlotus platform management dashboard.</p>

          <ul className="mt-7 flex flex-col gap-3 xl:mt-9 xl:gap-4">
            <Feature icon={ShieldCheck} text="Secure & Reliable Administration" />
            <Feature icon={BarChart3} text="Real-Time Insights & Analytics" />
            <Feature icon={Settings} text="Complete Control at Your Fingertips" />
          </ul>
        </div>

        <DashboardArt />

        {/* S-curved edge between the two panels (same vertical gradient as the login side) */}
        <svg className="pointer-events-none absolute inset-y-0 -right-px h-full w-[88px]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="adm-edge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F7FAFF" />
              <stop offset="1" stopColor="#E3F0FF" />
            </linearGradient>
          </defs>
          <path d="M62 0C28 22 78 44 70 62C62 80 30 92 22 100L100 100L100 0Z" fill="url(#adm-edge)" />
        </svg>
      </aside>

      {/* Login side (right) */}
      <main className="flex flex-col bg-gradient-to-b from-[#F7FAFF] to-[#E3F0FF]">
        <header className="flex items-center gap-3 bg-gradient-to-r from-[#052B63] to-[#063D91] px-5 py-4 text-white lg:hidden">
          <img src="/lotus.png" alt="" aria-hidden="true" className="size-9" />
          <div className="leading-tight">
            <p className="text-base font-semibold">Exchlotus</p>
            <p className="text-xs text-white/70">Platform Operations Control Center</p>
          </div>
        </header>

        <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8 xl:px-[6%]">
          <div className="w-full max-w-[460px] rounded-3xl border border-[#DCE8F8] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(5,43,99,0.28)] sm:p-9 lg:max-w-[700px] lg:rounded-[32px] lg:p-10 xl:p-14">
            <div className="mb-7 flex flex-col items-center text-center">
              <img src="/lotus.png" alt="" aria-hidden="true" className="size-16 lg:size-24" />
              <h1 className="mt-2 text-3xl font-bold lg:text-5xl tracking-tight text-[#052B63]">Exchlotus</h1>
              <p className="text-lg font-semibold text-[#0875D1] lg:text-3xl">Admin</p>
              <p className="mt-3 text-sm text-[#5B7194] lg:mt-5 lg:text-lg">{challenge ? "Enter your authenticator code" : "Sign in to your admin account"}</p>
            </div>

            {!challenge ? (
              <form className="flex flex-col gap-5" onSubmit={handlePasswordSubmit}>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 text-sm font-medium" htmlFor="email">
                    <Mail className="size-4 text-[#063D91]" aria-hidden="true" />
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoFocus
                    autoComplete="username"
                    placeholder="name@exchlotus.com"
                    className={fieldClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 text-sm font-medium" htmlFor="password">
                    <Lock className="size-4 text-[#063D91]" aria-hidden="true" />
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className={`${fieldClass} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                      className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-[#5B7194] transition-colors hover:text-[#063D91] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0875D1]"
                    >
                      {showPassword ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
                    </button>
                  </div>
                </div>
                <Message text={message} locked={locked} />
                <SubmitButton disabled={submitting || locked} busy={submitting} idle="Sign In" busyText="Signing in…" />
              </form>
            ) : (
              <form className="flex flex-col gap-5" onSubmit={handleMfaSubmit}>
                <p className="flex items-start gap-2 text-sm text-[#5B7194]">
                  <KeyRound className="mt-0.5 size-4 shrink-0 text-[#063D91]" aria-hidden="true" />
                  Open your authenticator app and enter the current 6-digit code.
                </p>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium" htmlFor="code">
                    6-digit code
                  </label>
                  <input
                    id="code"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    autoFocus
                    autoComplete="one-time-code"
                    className={`${fieldClass} text-center text-xl tracking-[0.5em]`}
                  />
                </div>
                <Message text={message} locked={locked} />
                <SubmitButton disabled={submitting || locked} busy={submitting} idle="Verify" busyText="Verifying…" />
                <button
                  type="button"
                  onClick={() => setChallenge(null)}
                  className="h-11 rounded-xl text-sm font-medium text-[#0875D1] transition-colors hover:bg-[#EAF3FF] focus-visible:outline-2 focus-visible:outline-[#0875D1]"
                >
                  Back
                </button>
              </form>
            )}

            <div className="mt-7 flex items-center gap-3 text-xs text-[#5B7194]">
              <span className="h-px flex-1 bg-[#DCE8F8]" />
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Secure Access
              </span>
              <span className="h-px flex-1 bg-[#DCE8F8]" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function Message({ text, locked }: { text: string | null; locked: boolean }) {
  if (!text) return null
  return (
    <p role={locked ? "status" : "alert"} className="rounded-lg border border-[#F3C4C4] bg-[#FEF1F1] px-3 py-2 text-sm text-[#B42318]">
      {text}
    </p>
  )
}

function SubmitButton({ disabled, busy, idle, busyText }: { disabled: boolean; busy: boolean; idle: string; busyText: string }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r lg:h-14 lg:text-lg from-[#063D91] to-[#09B8F4] text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(8,117,209,0.7)] transition-[filter,transform] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0875D1] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100"
    >
      {busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <LogIn className="size-5" aria-hidden="true" />}
      {busy ? busyText : idle}
    </button>
  )
}

function Feature({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <li className="flex items-center gap-4">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 xl:size-14">
        <Icon className="size-6 text-[#7DD8FF] xl:size-7" aria-hidden="true" />
      </span>
      <span className="max-w-[18rem] text-sm text-white/90 xl:text-lg">{text}</span>
    </li>
  )
}

/** Decorative dashboard + shield illustration, drawn in SVG (no image assets). */
function DashboardArt() {
  return (
    <div className="relative mt-4 flex justify-center" aria-hidden="true">
      <svg viewBox="0 0 520 300" className="w-full max-w-[440px] xl:max-w-[480px]" fill="none">
        <defs>
          <linearGradient id="adm-scr" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0A3A82" />
            <stop offset="1" stopColor="#062A63" />
          </linearGradient>
          <linearGradient id="adm-shd" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5CCBFF" />
            <stop offset="1" stopColor="#0875D1" />
          </linearGradient>
          <linearGradient id="adm-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#09B8F4" />
            <stop offset="1" stopColor="#0875D1" />
          </linearGradient>
        </defs>
        <path d="M70 250h340l24 24H46z" fill="#0A4AA5" opacity=".85" />
        <rect x="88" y="40" width="304" height="196" rx="12" fill="#041E4A" stroke="#4FA8F0" strokeOpacity=".5" />
        <rect x="98" y="50" width="284" height="176" rx="6" fill="url(#adm-scr)" />
        <rect x="108" y="60" width="40" height="156" rx="4" fill="#0B4FB0" opacity=".35" />
        <g fill="#7DD8FF" opacity=".7">
          <rect x="116" y="74" width="24" height="4" rx="2" />
          <rect x="116" y="92" width="24" height="4" rx="2" />
          <rect x="116" y="110" width="24" height="4" rx="2" />
          <rect x="116" y="128" width="24" height="4" rx="2" />
        </g>
        <rect x="160" y="62" width="64" height="28" rx="4" fill="#0B4FB0" opacity=".45" />
        <rect x="232" y="62" width="64" height="28" rx="4" fill="#0B4FB0" opacity=".45" />
        <rect x="304" y="62" width="68" height="28" rx="4" fill="#0B4FB0" opacity=".45" />
        <polyline points="164,150 196,134 226,142 262,112 296,124 332,92 366,100" stroke="#5CCBFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <g fill="url(#adm-bar)">
          <rect x="168" y="188" width="14" height="26" rx="2" />
          <rect x="190" y="176" width="14" height="38" rx="2" />
          <rect x="212" y="182" width="14" height="32" rx="2" />
          <rect x="234" y="164" width="14" height="50" rx="2" />
          <rect x="256" y="172" width="14" height="42" rx="2" />
          <rect x="278" y="156" width="14" height="58" rx="2" />
          <rect x="300" y="166" width="14" height="48" rx="2" />
          <rect x="322" y="148" width="14" height="66" rx="2" />
        </g>
        <path d="M402 96l56 20v52c0 38-24 66-56 80-32-14-56-42-56-80v-52z" fill="url(#adm-shd)" stroke="#BFE9FF" strokeOpacity=".7" strokeWidth="3" />
        <rect x="380" y="150" width="44" height="36" rx="6" fill="#EAF6FF" />
        <path d="M388 150v-10a14 14 0 0128 0v10" stroke="#EAF6FF" strokeWidth="7" strokeLinecap="round" />
        <circle cx="402" cy="166" r="5" fill="#0875D1" />
        <rect x="399.5" y="166" width="5" height="12" rx="2.5" fill="#0875D1" />
      </svg>
    </div>
  )
}
