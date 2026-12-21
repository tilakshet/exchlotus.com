import type { ReactNode } from "react"

interface SectionContainerProps {
  id?: string
  className?: string
  children: ReactNode
  /** Landmark label for screen readers when the section has no visible heading id to reference. */
  ariaLabel?: string
}

/** Shared section wrapper: consistent horizontal padding, vertical rhythm and max width. No entrance animation. */
export function SectionContainer({ id, className = "", children, ariaLabel }: SectionContainerProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={`w-full px-[16px] py-10 sm:px-[24px] md:py-14 lg:px-[32px] ${className}`}>
      {children}
    </section>
  )
}
