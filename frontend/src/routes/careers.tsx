import { createFileRoute } from "@tanstack/react-router"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/careers")({
  component: CareersPage,
})

function CareersPage() {
  return (
    <InfoPageLayout>
      <PageHero title="Careers" description="There are no open positions at the moment." />
      <SectionContainer ariaLabel="Careers">
        <div className="mx-auto max-w-5xl text-sm text-(--landing-text-secondary)">
          <p>
            To be considered for future roles, email your resume to{" "}
            <a href="mailto:careers@exchlotus.com?subject=Resume%20Submission" className="text-(--landing-text-primary) underline underline-offset-2">
              careers@exchlotus.com
            </a>
            .
          </p>
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
