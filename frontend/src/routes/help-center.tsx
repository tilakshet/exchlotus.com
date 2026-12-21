import { createFileRoute, Link, type LinkProps } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/help-center")({
  component: HelpCenterPage,
})

interface HelpTopic {
  label: string
  to: LinkProps["to"]
}

// Every destination below is a real, working page.
const helpGroups: { title: string; topics: HelpTopic[] }[] = [
  {
    title: "Account",
    topics: [
      { label: "Profile", to: "/dashboard/account/profile" },
      { label: "Identity verification (KYC)", to: "/dashboard/account/kyc" },
      { label: "Log in or reset your password", to: "/login" },
    ],
  },
  {
    title: "Wallet",
    topics: [
      { label: "Deposit", to: "/dashboard/account/deposit" },
      { label: "Withdraw", to: "/dashboard/account/withdraw" },
      { label: "Add a bank account", to: "/dashboard/account/add-bank" },
      { label: "Transaction history", to: "/dashboard/account/history" },
    ],
  },
  {
    title: "Rewards",
    topics: [
      { label: "Loyalty tiers", to: "/dashboard/account/loyalty" },
      { label: "Bonus wallet", to: "/dashboard/bonus" },
      { label: "Refer & Earn", to: "/dashboard/refer-earn" },
    ],
  },
  {
    title: "Need more help?",
    topics: [
      { label: "Frequently asked questions", to: "/faq" },
      { label: "Your support tickets", to: "/dashboard/account/support" },
      { label: "Contact us", to: "/contact" },
    ],
  },
]

function HelpCenterPage() {
  return (
    <InfoPageLayout>
      <PageHero title="Help Center" description="Quick links to the pages you are most likely to need." />

      <SectionContainer ariaLabel="Help topics">
        <div className="mx-auto grid max-w-7xl gap-x-[48px] gap-y-[32px] sm:grid-cols-2">
          {helpGroups.map(({ title, topics }) => (
            <div key={title}>
              <h2 className="text-sm font-semibold text-(--landing-text-primary)">{title}</h2>
              <ul className="mt-[8px] divide-y divide-white/10 border-t border-white/10">
                {topics.map((topic) => (
                  <li key={topic.label}>
                    <Link
                      to={topic.to}
                      className="flex items-center justify-between gap-[8px] py-[12px] text-sm text-(--landing-text-secondary) outline-none transition-colors hover:text-(--landing-text-primary) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                    >
                      {topic.label}
                      <ArrowRight className="size-[16px] shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
