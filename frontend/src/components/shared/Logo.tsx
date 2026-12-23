import logoDarkImg from "@/assets/logo-dark-trim.png"

/**
 * logo.png's navy "EXCH" text nearly disappears on a dark surface —
 * logo-dark.png is a pixel-remapped variant, same transparent background
 * and unchanged blue lotus/"LOTUS" wordmark, "EXCH" remapped to a light
 * neutral. Used unconditionally now that the whole app is one dark
 * cornflower-blue theme. The file is cropped tight to the artwork (the
 * original had ~65% transparent padding), so `heightClass` is the real
 * height of the logo itself.
 */
export function Logo({ heightClass = "h-[32px]" }: { heightClass?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center">
      <img src={logoDarkImg} alt="exchlotus — play, win, repeat" className={`exchlotus-logo max-w-none ${heightClass}`} />
    </span>
  )
}
