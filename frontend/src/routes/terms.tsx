import { createFileRoute } from "@tanstack/react-router"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/terms")({
  component: TermsPage,
})

// The legal text itself must be supplied by the business / its legal
// counsel. Replace the placeholder paragraph below with the final document.
function TermsPage() {
  return (
    <InfoPageLayout>
      <PageHero title="Terms &amp; Conditions" description="The rules for using EXCHLOTUS." />
      <SectionContainer ariaLabel="Terms &amp; Conditions">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-2xl text-sm text-(--landing-text-secondary)">The full Terms &amp; Conditions are being finalised and will be published on this page. Until then, please contact support if you have a question about how the platform works.</p>
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
