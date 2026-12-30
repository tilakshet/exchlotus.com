import logoDarkImg from "@/assets/logo.svg"

/**
 * The full lockup as vector art (traced from logo.png, with "EXCH" and the
 * tagline in a light neutral for the dark theme), so it stays sharp at any
 * size and pixel density. `heightClass` is the real height of the logo.
 */
export function Logo({ heightClass = "h-[32px]" }: { heightClass?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center">
      <img src={logoDarkImg} alt="exchlotus — play, win, repeat" className={`exchlotus-logo max-w-none ${heightClass}`} />
    </span>
  )
}
