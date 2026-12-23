import { useEffect, useRef, useState, type FormEvent } from "react"
import { useNavigate } from "@tanstack/react-router"
import { Search, X } from "lucide-react"

/**
 * Navbar search — submits to /dashboard/search, which is reachable without a
 * session same as the rest of /dashboard (see dashboard.tsx). Shared between
 * LandingHeader and TopNavbar so both navbars search the same real catalog
 * the same way.
 *
 * Desktop (≥1024px): an inline field, centred between the logo and the
 * actions. Phones: a search icon that opens a full-width bar over the header
 * (the inline field would be too cramped there).
 */
export function NavSearchBar() {
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    setOpen(false)
    navigate({ to: "/dashboard/search", search: { q } })
  }

  return (
    <>
      {/* Desktop */}
      <form
        role="search"
        onSubmit={handleSubmit}
        className="mx-auto hidden h-[42px] min-w-0 max-w-xl flex-1 items-center gap-[10px] rounded-[10px] border border-[#2B2B2B] bg-(--landing-bg-1) px-[14px] text-(--landing-text-primary) transition-colors duration-150 hover:border-white/25 focus-within:border-(--brand-green-text)/70 lg:flex"
      >
        <Search className="size-[18px] shrink-0 text-(--landing-text-secondary)" aria-hidden="true" />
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

      {/* Phones */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search games"
        className="mj-icon-btn ml-auto flex size-[36px] shrink-0 items-center justify-center rounded-[10px] bg-white/5 text-(--landing-text-primary) outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold) lg:hidden"
      >
        <Search className="size-[18px]" aria-hidden="true" />
      </button>
      {open && (
        <form
          role="search"
          onSubmit={handleSubmit}
          className="fixed inset-x-0 top-0 z-[70] flex h-[60px] items-center gap-[10px] border-b border-[#2B2B2B] bg-[#111111] px-[12px] lg:hidden"
        >
          <Search className="size-[18px] shrink-0 text-(--landing-text-secondary)" aria-hidden="true" />
          <label htmlFor="nav-search-mobile" className="sr-only">
            Search games
          </label>
          <input
            id="nav-search-mobile"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search games…"
            className="h-[40px] min-w-0 flex-1 bg-transparent text-base text-(--landing-text-primary) outline-none placeholder:text-(--landing-text-muted)"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close search"
            className="flex size-[40px] shrink-0 items-center justify-center rounded-[8px] text-(--landing-text-secondary) outline-none hover:text-(--landing-text-primary) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
          >
            <X className="size-[20px]" aria-hidden="true" />
          </button>
        </form>
      )}
    </>
  )
}
