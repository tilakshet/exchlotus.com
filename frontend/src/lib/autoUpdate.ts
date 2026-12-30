import type { AnyRouter } from "@tanstack/react-router"

/**
 * Moves already-open tabs and installed apps onto a new deployment without
 * interrupting anyone. The build writes its id to /version.json (a static
 * file, see vite.config.ts); when that differs from the id this page was built
 * with, the page reloads at a moment where nothing is lost:
 *   - the next time the user goes to another page, or
 *   - on returning to the app after a long absence, with no popup (game,
 *     payment, confirmation) open.
 * Login survives the reload (it is kept in localStorage).
 */
const CHECK_EVERY_MS = 5 * 60_000
const LONG_ABSENCE_MS = 30 * 60_000
const TRIED_KEY = "exchlotus:updated-to"

export function startAutoUpdate(router: AnyRouter) {
  if (!import.meta.env.PROD) return

  let newBuild: string | null = null
  let hiddenSince = 0

  async function check() {
    try {
      const response = await fetch("/version.json", { cache: "no-store" })
      const { build } = (await response.json()) as { build?: string }
      // One reload per build: if a cache still serves the old page afterwards,
      // don't keep reloading it.
      if (build && build !== __BUILD_ID__ && sessionStorage.getItem(TRIED_KEY) !== build) newBuild = build
    } catch {
      /* offline or mid-deploy: try again at the next check */
    }
  }

  function markTried() {
    sessionStorage.setItem(TRIED_KEY, newBuild!)
  }

  router.subscribe("onBeforeNavigate", ({ toLocation, pathChanged }) => {
    if (!newBuild || !pathChanged) return
    markTried()
    window.location.assign(toLocation.href)
  })

  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "hidden") {
      hiddenSince = Date.now()
      return
    }
    const away = hiddenSince ? Date.now() - hiddenSince : 0
    await check()
    if (newBuild && away > LONG_ABSENCE_MS && !document.querySelector('[role="dialog"], [role="alertdialog"]')) {
      markTried()
      window.location.reload()
    }
  })

  window.setInterval(() => {
    if (document.visibilityState === "visible") void check()
  }, CHECK_EVERY_MS)
}
