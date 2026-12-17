import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { FocusEvent, KeyboardEvent, TouchEvent } from "react"

interface CarouselOptions {
  count: number
  intervalMs?: number
  enabled?: boolean
}

export function useCarousel({ count, intervalMs = 5000, enabled = true }: CarouselOptions) {
  const [activeIndex, setActiveIndex] = useState(0)
  // Hover and keyboard-focus are tracked separately. A mouse click that merely
  // leaves focus on a slide/dot/arrow must NOT keep the carousel paused
  // forever — only genuine keyboard focus (:focus-visible) pauses it.
  const [isHovered, setIsHovered] = useState(false)
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false)
  const isPaused = isHovered || isKeyboardFocused
  const touchStartX = useRef<number | null>(null)

  const goTo = useCallback(
    (index: number) => {
      if (count <= 0) return
      setActiveIndex(((index % count) + count) % count)
    },
    [count]
  )

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo])
  const previous = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo])

  useEffect(() => {
    if (!enabled || isPaused || count <= 1) return
    const id = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % count)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [count, enabled, intervalMs, isPaused])

  useEffect(() => {
    if (activeIndex >= count) setActiveIndex(0)
  }, [activeIndex, count])

  const handlers = useMemo(
    () => ({
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      onFocus: (event: FocusEvent) => {
        const target = event.target as HTMLElement
        if (target.matches?.(":focus-visible")) setIsKeyboardFocused(true)
      },
      onBlur: () => setIsKeyboardFocused(false),
      onTouchStart: (event: TouchEvent) => {
        setIsHovered(false)
        touchStartX.current = event.touches[0]?.clientX ?? null
      },
      onTouchEnd: (event: TouchEvent) => {
        const startX = touchStartX.current
        touchStartX.current = null
        if (startX === null) return
        const distance = startX - (event.changedTouches[0]?.clientX ?? startX)
        if (Math.abs(distance) < 40) return
        if (distance > 0) next()
        else previous()
      },
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === "ArrowRight") {
          event.preventDefault()
          next()
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          previous()
        }
      },
    }),
    [next, previous]
  )

  return { activeIndex, goTo, next, previous, isPaused, handlers }
}
