import { useState, type FormEvent } from "react"
import { useNavigate } from "@tanstack/react-router"
import { Search } from "lucide-react"

/**
 * Desktop-only (≥1024px) navbar search — submits to /dashboard/search,
 * which is reachable without a session same as the rest of /dashboard (see
 * dashboard.tsx). Shared between LandingHeader and TopNavbar so both
 * navbars search the same real catalog the same way. Hidden below `lg:`
 * entirely (icon included) — mobile users search from BottomNavBar's
 * catalog sections instead, not a cramped navbar field.
 */
export function NavSearchBar() {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate({ to: "/dashboard/search", search: { q } })
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="hidden min-w-0 max-w-72 flex-1 items-center gap-2 rounded-(--landing-radius-full) border border-white/20 bg-white/8 px-3.5 py-2 text-(--landing-text-primary) shadow-[inset_0_1px_0_rgba(255,255,255,.12)] backdrop-blur transition-all focus-within:border-(--landing-gold-text) focus-within:shadow-[0_0_20px_-4px_rgba(125,220,87,.6)] lg:flex"
    >
      <Search className="size-5 shrink-0 text-(--landing-text-secondary)" aria-hidden="true" />
      <label htmlFor="nav-search" className="sr-only">
        Search games
      </label>
      <input
        id="nav-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search games…"
        className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-(--landing-text-muted)"
      />
    </form>
  )
}
