import { createFileRoute, Link } from "@tanstack/react-router"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/about")({
  component: AboutPage,
})

const platform = [
  { title: "Games", text: "Slots, crash games, card games and live casino from our game providers, with search and favourites." },
  { title: "Wallet", text: "One balance for every game. Deposit by UPI and withdraw to your bank account." },
  { title: "Rewards", text: "Loyalty tiers, a bonus wallet and a referral programme, all from your account page." },
  { title: "Support", text: "Help Center, FAQ and support tickets if something goes wrong." },
] as const

function AboutPage() {
  return (
    <InfoPageLayout>
      <PageHero
        title="About EXCHLOTUS"
        description="An online gaming platform with one login and one wallet across every game."
      />

      <SectionContainer ariaLabel="About EXCHLOTUS">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-2xl text-base text-(--landing-text-secondary)">
            Every game on EXCHLOTUS is run by its game provider and launched from inside the platform. We build the lobby, the wallet
            and the account tools around them.
          </p>

          <dl className="mt-10 grid gap-x-[48px] gap-y-[28px] sm:grid-cols-2">
            {platform.map(({ title, text }) => (
              <div key={title} className="border-t border-white/10 pt-[16px]">
                <dt className="text-sm font-semibold text-(--landing-text-primary)">{title}</dt>
                <dd className="mt-1.5 text-sm text-(--landing-text-secondary)">{text}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-12 text-sm text-(--landing-text-secondary)">
            Questions about the platform?{" "}
            <Link to="/contact" className="text-(--landing-text-primary) underline underline-offset-2">
              Contact us
            </Link>
            . For play limits and safety, see{" "}
            <Link to="/responsible-gaming" className="text-(--landing-text-primary) underline underline-offset-2">
              Responsible Gaming
            </Link>
            .
          </p>
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
