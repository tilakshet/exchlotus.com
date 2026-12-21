import { memo } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CarouselNavigationProps {
  onPrevious: () => void
  onNext: () => void
}

const navButton =
  "absolute top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-[8px] border border-white/15 bg-[#070D0A]/70 text-white opacity-0 transition-opacity duration-150 hover:bg-[#070D0A]/90 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-(--brand-gold-bright) md:flex group-hover:opacity-100"

export const CarouselNavigation = memo(function CarouselNavigation({ onPrevious, onNext }: CarouselNavigationProps) {
  return (
    <>
      <button type="button" onClick={onPrevious} aria-label="Previous hero banner" className={cn(navButton, "left-5")}>
        <ChevronLeft className="size-7.5" aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} aria-label="Next hero banner" className={cn(navButton, "right-5")}>
        <ChevronRight className="size-7.5" aria-hidden="true" />
      </button>
    </>
  )
})
