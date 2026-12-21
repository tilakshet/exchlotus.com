import { createFileRoute } from "@tanstack/react-router"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
})

// The legal text itself must be supplied by the business / its legal
// counsel. Replace the placeholder paragraph below with the final document.
function PrivacyPage() {
  return (
    <InfoPageLayout>
      <PageHero title="Privacy Policy" description="How EXCHLOTUS handles your personal information." />
      <SectionContainer ariaLabel="Privacy Policy">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-2xl text-sm text-(--landing-text-secondary)">The full Privacy Policy is being finalised and will be published on this page. Until then, please contact support if you have a question about your data.</p>
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
