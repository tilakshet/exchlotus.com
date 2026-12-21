import type { ReactNode } from "react"

interface CardProps {
  children: ReactNode
  className?: string
  as?: "div" | "li"
}

/** Flat surface with a hairline border. No hover effects: cards here are content, not controls. */
export function Card({ children, className = "", as = "div" }: CardProps) {
  const Comp = as
  return (
    <Comp className={`rounded-[10px] border border-white/10 bg-(--landing-bg-2) p-[20px] sm:p-[24px] ${className}`}>
      {children}
    </Comp>
  )
}
