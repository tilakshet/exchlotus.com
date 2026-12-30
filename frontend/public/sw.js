/*
 * EXCHLOTUS service worker — deliberately minimal and static-only.
 *
 * What it does:
 *   - Serves the build's own hashed files (/assets/*, never changes once
 *     built) from the device after the first load, so a returning player
 *     downloads less and the server handles fewer requests.
 *   - Shows /offline.html when a page can't be loaded because there's no
 *     network.
 *
 * What it NEVER touches (always goes straight to the network, untouched):
 *   - /api/*, /admin-api/*, /socket.io/*  (wallet, payments, auth, games)
 *   - any other origin (game providers, payment pages, analytics, fonts)
 *   - non-GET requests, range requests
 *   - HTML pages — always fetched fresh, so a deploy is picked up at once.
 *
 * Bump CACHE_VERSION only if this file's caching rules change.
 */
const CACHE_VERSION = "v3"
const STATIC_CACHE = `exchlotus-static-${CACHE_VERSION}`
const OFFLINE_URL = "/offline.html"
const PRECACHE = [OFFLINE_URL, "/icons/v2/icon-192.png"]

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STATIC_CACHE).then((cache) => cache.addAll(PRECACHE)))
  self.skipWaiting()
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k.startsWith("exchlotus-") && k !== STATIC_CACHE).map((k) => caches.delete(k)))
      await self.clients.claim()
    })()
  )
})

self.addEventListener("fetch", (event) => {
  const request = event.request
  if (request.method !== "GET" || request.headers.has("range")) return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin-api/") || url.pathname.startsWith("/socket.io/")) return

  // Page loads: network only; fall back to the offline page if it fails.
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)))
    return
  }

  // Hashed build files and app icons: cache first, fill on first use.
  if (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            // Only keep real files: an SPA fallback (HTML for a missing
            // chunk) must never be cached as if it were that file.
            const type = response.headers.get("content-type") || ""
            if (response.ok && !type.includes("text/html")) {
              const copy = response.clone()
              caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy))
            }
            return response
          })
      )
    )
  }
})
