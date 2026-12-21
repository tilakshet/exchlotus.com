export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-bold tracking-tight text-[color:var(--landing-text-primary)] sm:text-2xl">{title}</h2>
      {description && <p className="mt-[8px] text-sm text-[color:var(--landing-text-secondary)]">{description}</p>}
    </div>
  )
}
