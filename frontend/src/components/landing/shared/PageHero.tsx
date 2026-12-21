import type { ReactNode } from "react"

interface PageHeroProps {
  title: string
  description?: string
  children?: ReactNode
}

/** Plain page title block for the info pages: left-aligned, no ornament. */
export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="border-b border-(--landing-border) px-[16px] pt-[24px] pb-[32px] sm:px-[24px] sm:pt-10 lg:px-[32px]">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold tracking-tight text-(--landing-text-primary) sm:text-4xl">{title}</h1>
        {description && <p className="mt-[12px] max-w-2xl text-base text-(--landing-text-secondary)">{description}</p>}
        {children}
      </div>
    </section>
  )
}
