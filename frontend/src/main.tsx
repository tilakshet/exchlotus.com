import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { Provider as ReduxProvider } from 'react-redux'
import { QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import { routeTree } from './routeTree.gen'
import { store } from '@/store'
import { queryClient } from '@/lib/query-client'
import { startAutoUpdate } from '@/lib/autoUpdate'
import { LotusSplash } from '@/components/shared/LotusSplash'
import { homeFeedQuery } from '@/hooks/useCategories'
import { trendingGamesQuery } from '@/hooks/useGames'

const router = createRouter({ routeTree })
startAutoUpdate(router)

// Ask for the home page's games right away instead of after the page's own
// code has downloaded and rendered.
if (window.location.pathname === '/') {
  void queryClient.prefetchQuery(homeFeedQuery)
  void queryClient.prefetchQuery(trendingGamesQuery)
}

// A route chunk's hash changes on every deploy, and the deploy replaces the
// whole static dir — so a tab left open across a deploy can try to fetch a
// chunk file that no longer exists. nginx's SPA fallback (try_files $uri
// /index.html) turns that missing-file request into a 200 text/html
// response instead of a 404, which the browser then refuses to run as a
// module (surfaces as "'text/html' is not a valid JavaScript MIME type" on
// Safari). Vite fires this event for exactly that case; reloading fetches
// the current index.html and resolves to the current chunk hashes.
window.addEventListener('vite:preloadError', () => {
  window.location.reload()
})

// Installable web app (PWA): the service worker only caches the build's own
// hashed files and shows an offline page — see public/sw.js. Production only,
// so it never interferes with the Vite dev server's hot reloading.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* not installable here (e.g. insecure origin) — the site works as normal */
    })
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <LotusSplash />
      </QueryClientProvider>
    </ReduxProvider>
  </StrictMode>,
)
