import { createFileRoute, Link } from "@tanstack/react-router"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/responsible-gaming")({
  component: ResponsibleGamingPage,
})

const limitTips = [
  { title: "Set a budget", description: "Decide what you can afford to spend before you start, and treat it as the cost of entertainment." },
  { title: "Set a time limit", description: "Choose a session length in advance and stop when it is up, win or lose." },
  { title: "Take breaks", description: "Step away regularly so you can judge your play clearly." },
  { title: "Do not chase losses", description: "Playing more to win money back usually makes losses larger. If you are down, stop for the day." },
] as const

const warningSigns = [
  "Spending more time or money than you planned",
  "Playing to escape stress, sadness or other problems",
  "Borrowing money, or using money meant for essentials, to play",
  "Feeling irritable or anxious when you try to cut back",
  "Hiding how much you play from family or friends",
] as const

const accountSafety = [
  { title: "Use a unique password", description: "Do not reuse a password from another site." },
  { title: "Never share your OTP or password", description: "EXCHLOTUS will never ask for them by phone, chat or email." },
  { title: "Log out on shared devices", description: "Always log out on public or shared computers and phones." },
] as const

function ListBlock({ title, items }: { title: string; items: readonly { title: string; description: string }[] }) {
  return (
    <div>
      <h2 className="text-xl font-bold tracking-tight text-(--landing-text-primary)">{title}</h2>
      <dl className="mt-[16px] divide-y divide-white/10 border-t border-white/10">
        {items.map((item) => (
          <div key={item.title} className="py-3.5 sm:grid sm:grid-cols-[220px_1fr] sm:gap-x-[24px]">
            <dt className="text-sm font-semibold text-(--landing-text-primary)">{item.title}</dt>
            <dd className="mt-[4px] text-sm text-(--landing-text-secondary) sm:mt-0">{item.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function ResponsibleGamingPage() {
  return (
    <InfoPageLayout>
      <PageHero
        title="Responsible Gaming"
        description="Gaming on EXCHLOTUS is for entertainment, not a way to make money or solve financial problems. You must be 18 or older to play."
      />

      <SectionContainer ariaLabel="Responsible gaming guidance">
        <div className="mx-auto flex max-w-7xl flex-col gap-[44px]">
          <ListBlock title="Stay in control" items={limitTips} />

          <div>
            <h2 className="text-xl font-bold tracking-tight text-(--landing-text-primary)">Signs it may be a problem</h2>
            <ul className="mt-[16px] divide-y divide-white/10 border-t border-white/10">
              {warningSigns.map((sign) => (
                <li key={sign} className="py-[12px] text-sm text-(--landing-text-secondary)">
                  {sign}
                </li>
              ))}
            </ul>
          </div>

          <ListBlock title="Protect your account" items={accountSafety} />

          <p className="max-w-2xl text-sm text-(--landing-text-secondary)">
            If gaming stops feeling like entertainment, talk to our team through{" "}
            <Link to="/contact" className="text-(--landing-text-primary) underline underline-offset-2">
              support
            </Link>
            , or contact a responsible-gambling helpline in your region for confidential help.
          </p>
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
