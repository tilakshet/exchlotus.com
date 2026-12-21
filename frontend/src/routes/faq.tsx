import { createFileRoute, Link } from "@tanstack/react-router"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"
import { SectionHeading } from "@/components/landing/shared/SectionHeading"
import { InfoAccordion, type AccordionItemData } from "@/components/landing/shared/Accordion"

export const Route = createFileRoute("/faq")({
  component: FaqPage,
})

const faqCategories: { title: string; items: AccordionItemData[] }[] = [
  {
    title: "General",
    items: [
      {
        id: "general-what-is",
        question: "What is EXCHLOTUS?",
        answer: "EXCHLOTUS is an online gaming platform with slots, crash games, card games and live casino from game providers, played from one wallet with one login.",
      },
      {
        id: "general-devices",
        question: "Which devices can I use EXCHLOTUS on?",
        answer: "Any modern desktop or mobile browser. There is no app to install.",
      },
      {
        id: "general-contact",
        question: "How do I contact support?",
        answer: (
          <>
            Visit our{" "}
            <Link to="/contact" className="underline underline-offset-2">
              Contact Us
            </Link>{" "}
            page, or check the{" "}
            <Link to="/help-center" className="underline underline-offset-2">
              Help Center
            </Link>{" "}
            for quick answers.
          </>
        ),
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        id: "account-create",
        question: "How do I create an account?",
        answer: "Choose Sign Up, enter your mobile number, verify it with the OTP we send, and set a password.",
      },
      {
        id: "account-password",
        question: "I forgot my password — what do I do?",
        answer: "Use Forgot Password on the login page. Enter your registered mobile number, verify the OTP, and set a new password.",
      },
      {
        id: "account-profile",
        question: "How do I update my profile details?",
        answer: "Go to My Account → My Profile from the dashboard to update your details.",
      },
    ],
  },
  {
    title: "Payments",
    items: [
      {
        id: "payments-deposit",
        question: "How do I deposit funds?",
        answer: "Go to My Account → Deposit, enter an amount and pay by UPI. Your balance is credited once the payment is confirmed.",
      },
      {
        id: "payments-transactions",
        question: "Where can I see my transactions?",
        answer: "Your full transaction history is available under My Account → Transactions.",
      },
      {
        id: "payments-secure",
        question: "Are my payments secure?",
        answer: "Payments are made through a hosted UPI checkout, and every wallet change is recorded in your transaction history.",
      },
    ],
  },
  {
    title: "Withdrawals",
    items: [
      {
        id: "withdrawals-how",
        question: "How do I withdraw?",
        answer: "Go to My Account → Withdraw, choose a bank account, enter the amount and submit. Requests are reviewed before payout to your bank account.",
      },
      {
        id: "withdrawals-minimum",
        question: "Is there a minimum withdrawal amount?",
        answer: "Minimums can vary — the Withdraw screen always shows the current limit before you confirm.",
      },
    ],
  },
  {
    title: "Games",
    items: [
      {
        id: "games-catalog",
        question: "Where can I find all the available games?",
        answer: "Open Casino or Live Casino from the menu. You can filter by category and provider, or search by name.",
      },
      {
        id: "games-fair",
        question: "Are the games fair?",
        answer: "Game outcomes are determined by each game provider's own system. EXCHLOTUS does not change them.",
      },
    ],
  },
  {
    title: "Rewards",
    items: [
      {
        id: "rewards-how",
        question: "How do rewards work?",
        answer: "Your loyalty tier and progress are shown under My Account → Loyalty. Bonus coins and referrals are under Bonus and Refer & Earn.",
      },
    ],
  },
  {
    title: "Security",
    items: [
      {
        id: "security-account",
        question: "How can I keep my account secure?",
        answer: "Use a unique password, never share your OTP or login details, and log out on shared devices.",
      },
      {
        id: "security-otp",
        question: "Will EXCHLOTUS ever ask for my OTP over phone or chat?",
        answer: "No. We will never ask for your OTP or password. Treat any such request as fraud.",
      },
    ],
  },
]

function FaqPage() {
  return (
    <InfoPageLayout>
      <PageHero title="FAQ" description="Answers to common questions about accounts, payments and games." />

      <SectionContainer ariaLabel="FAQ categories">
        <div className="mx-auto flex max-w-7xl flex-col gap-[36px]">
          {faqCategories.map((category) => (
            <div key={category.title}>
              <SectionHeading title={category.title} />
              <div className="mt-[16px] max-w-3xl">
                <InfoAccordion items={category.items} />
              </div>
            </div>
          ))}
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}
