import { createFileRoute, Link } from "@tanstack/react-router"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/blog")({
  component: BlogPage,
})

// No blog backend/CMS exists yet, so this shows a plain empty state rather
// than invented articles.
function BlogPage() {
  return (
    <InfoPageLayout>
      <PageHero title="Blog" />
      <SectionContainer ariaLabel="Blog posts">
        <div className="mx-auto max-w-7xl text-sm text-(--landing-text-secondary)">
          <p>No posts yet.</p>
          <Link to="/" className="mt-[12px] inline-block text-(--landing-text-primary) underline underline-offset-2">
            Back to games
          </Link>
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
