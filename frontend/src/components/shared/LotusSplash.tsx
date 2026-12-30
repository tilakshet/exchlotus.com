import { useEffect, useState } from "react"
import logo from "@/assets/logo-dark-trim.png"
import "./LotusSplash.css"

/**
 * Startup animation: the header logo's lotus opens petal by petal, then the
 * wordmark appears and the overlay fades out over the app, which loads
 * normally underneath. Every visible pixel comes from the existing logo file:
 * each petal is that image masked along one petal outline, and the final frame
 * is the unmasked original.
 */

/** Petal centrelines, traced on a 3x enlargement; MASK_TRANSFORM maps them onto the logo file. */
const PETALS = [
  { name: "outer-left", d: "M490 535L400 480L290 450L180 450L40 445L80 580L160 710L280 820L420 900L560 915L670 870" },
  { name: "outer-right", d: "M920 630L950 560L1040 490L1160 460L1290 455L1405 465L1360 590L1290 710L1170 840L1030 910L890 915L785 890" },
  { name: "inner-left", d: "M730 500L720 430L660 340L590 250L460 180L335 140L320 300L325 450L370 590L450 680L555 750L650 848" },
  { name: "inner-right", d: "M775 375L890 290L1000 205L1120 160L1125 300L1120 470L1080 600L1030 670L965 725" },
  {
    name: "centre",
    d: "M835 232L722 80L640 185L575 280L540 380L540 500L560 600L620 720L660 800L670 860M722 80L840 240M850 330L900 430L910 520L880 650L830 770L760 835",
  },
]
const MASK_TRANSFORM = "matrix(0.207 0 0 0.21223 -0.86 -3.46)"

const SEEN_KEY = "exchlotus:splash-seen"
const PLAY_MS = 3200
const REDUCED_PLAY_MS = 900
const FADE_MS = 500
const LOAD_TIMEOUT_MS = 2500

/** Once per browser tab, so reloads and returns from payment or game pages are not delayed. */
function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1"
  } catch {
    return false
  }
}

export function LotusSplash() {
  const [phase, setPhase] = useState<"loading" | "playing" | "leaving" | "done">(() =>
    alreadySeen() ? "done" : "loading",
  )

  // Start only once the artwork is decoded; give up if it is slow or missing.
  useEffect(() => {
    if (phase !== "loading") return
    const img = new Image()
    const timeout = window.setTimeout(() => setPhase("done"), LOAD_TIMEOUT_MS)
    img.onload = () => setPhase("playing")
    img.onerror = () => setPhase("done")
    img.src = logo
    return () => {
      window.clearTimeout(timeout)
      img.onload = null
      img.onerror = null
    }
  }, [phase])

  useEffect(() => {
    if (phase !== "playing" && phase !== "leaving") return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const delay = phase === "leaving" ? FADE_MS : reduced ? REDUCED_PLAY_MS : PLAY_MS
    const timer = window.setTimeout(() => {
      if (phase === "playing") return setPhase("leaving")
      try {
        sessionStorage.setItem(SEEN_KEY, "1")
      } catch {
        /* storage blocked: the splash simply plays again next load */
      }
      setPhase("done")
    }, delay)
    return () => window.clearTimeout(timer)
  }, [phase])

  if (phase === "done") return null

  return (
    // Tap or click skips. Purely decorative, so hidden from screen readers.
    <div
      className={`lotus-splash ${phase === "leaving" ? "lotus-splash--leaving" : ""}`}
      aria-hidden="true"
      onClick={() => setPhase("leaving")}
    >
      {phase !== "loading" && (
        <>
          <svg className="lotus-splash__flower" viewBox="0 0 296 200">
            <defs>
              {PETALS.map((petal) => (
                <mask key={petal.name} id={`lotus-${petal.name}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="200">
                  <path d={petal.d} transform={MASK_TRANSFORM} fill="none" stroke="#fff" strokeWidth="90" strokeLinecap="round" />
                </mask>
              ))}
            </defs>
            {PETALS.map((petal) => (
              <g key={petal.name} className={`lotus-petal lotus-petal--${petal.name}`}>
                <image href={logo} width="1000" height="200" mask={`url(#lotus-${petal.name})`} />
              </g>
            ))}
            <image className="lotus-splash__original" href={logo} width="1000" height="200" />
          </svg>
          <svg className="lotus-splash__wordmark" viewBox="318 30 682 170">
            <image href={logo} width="1000" height="200" />
          </svg>
        </>
      )}
    </div>
  )
}
