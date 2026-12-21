import { useState, type ReactNode } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { CheckCircle2, TriangleAlert } from "lucide-react"
import { InfoPageLayout } from "@/components/landing/shared/InfoPageLayout"
import { PageHero } from "@/components/landing/shared/PageHero"
import { SectionContainer } from "@/components/landing/shared/SectionContainer"

export const Route = createFileRoute("/contact")({
  component: ContactPage,
})

const SUPPORT_EMAIL = "support@exchlotus.com"

const contactSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  subject: z.string().min(3, "Subject is too short"),
  message: z.string().min(10, "Message should be at least 10 characters"),
})
type ContactValues = z.infer<typeof contactSchema>

const contactInfo: { title: string; detail: string; href?: string }[] = [
  { title: "Email", detail: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
  { title: "Response time", detail: "We aim to reply to every email within 24 hours." },
  { title: "Location", detail: "Pune, India" },
]

/**
 * No contact API exists in this backend, so submitting doesn't fake a
 * network call — it opens the visitor's email client with the fields
 * pre-filled via a mailto: link, addressed to SUPPORT_EMAIL. The
 * submitting/success/error states below are real states of that action
 * (validate → attempt to open the mail client → confirm), not simulated
 * backend latency.
 */
function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) })

  function onSubmit(values: ContactValues) {
    setStatus("submitting")
    try {
      const body = `${values.message}\n\n— ${values.fullName} (${values.email})`
      const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
      window.location.href = mailto
      setStatus("success")
      reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <InfoPageLayout>
      <PageHero title="Contact us" description="Email is the fastest way to reach support." />

      <SectionContainer ariaLabel="Contact EXCHLOTUS">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="flex flex-col gap-[24px]">
            <dl className="flex flex-col gap-[20px]">
              {contactInfo.map(({ title, detail, href }) => (
                <div key={title} className="border-t border-white/10 pt-[16px]">
                  <dt className="text-sm font-semibold text-(--landing-text-primary)">{title}</dt>
                  <dd className="mt-[4px] text-sm text-(--landing-text-secondary)">
                    {href ? (
                      <a href={href} className="underline underline-offset-2 hover:text-(--landing-text-primary)">
                        {detail}
                      </a>
                    ) : (
                      detail
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-(--landing-text-muted)">
              For a quick answer, try the{" "}
              <Link to="/faq" className="underline underline-offset-2 hover:text-(--landing-text-primary)">
                FAQ
              </Link>{" "}
              or the{" "}
              <Link to="/help-center" className="underline underline-offset-2 hover:text-(--landing-text-primary)">
                Help Center
              </Link>
              .
            </p>
          </div>
          <div className="rounded-[10px] border border-white/10 bg-(--landing-bg-2) p-[20px] sm:p-[28px]">
            {status === "success" ? (
              <div className="flex flex-col items-center gap-[12px] py-10 text-center">
                <CheckCircle2 className="size-[40px] text-(--landing-emerald)" aria-hidden="true" />
                <h3 className="text-lg font-bold text-(--landing-text-primary)">Your email app should be opening now</h3>
                <p className="max-w-sm text-sm text-(--landing-text-secondary)">
                  Finish sending the message from there. Didn't open?{" "}
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-2">
                    Email us directly at {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-[8px] text-sm font-bold text-(--landing-gold-text) underline underline-offset-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-[20px]">
                {status === "error" && (
                  <p role="alert" className="flex items-center gap-[8px] rounded-(--landing-radius-sm) border border-red-500/30 bg-red-500/10 px-[12px] py-[8px] text-xs text-red-300">
                    <TriangleAlert className="size-[16px] shrink-0" aria-hidden="true" />
                    Couldn't open your email client. Please email {SUPPORT_EMAIL} directly.
                  </p>
                )}

                <Field label="Full Name" error={errors.fullName?.message}>
                  <input
                    type="text"
                                        className="w-full rounded-[8px] border border-white/15 bg-(--landing-bg-1) px-3.5 py-[12px] text-sm text-(--landing-text-primary) outline-none placeholder:text-(--landing-text-muted) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                    {...register("fullName")}
                  />
                </Field>

                <Field label="Email" error={errors.email?.message}>
                  <input
                    type="email"
                                        className="w-full rounded-[8px] border border-white/15 bg-(--landing-bg-1) px-3.5 py-[12px] text-sm text-(--landing-text-primary) outline-none placeholder:text-(--landing-text-muted) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                    {...register("email")}
                  />
                </Field>

                <Field label="Subject" error={errors.subject?.message}>
                  <input
                    type="text"
                                        className="w-full rounded-[8px] border border-white/15 bg-(--landing-bg-1) px-3.5 py-[12px] text-sm text-(--landing-text-primary) outline-none placeholder:text-(--landing-text-muted) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                    {...register("subject")}
                  />
                </Field>

                <Field label="Message" error={errors.message?.message}>
                  <textarea
                    rows={5}
                                        className="w-full resize-none rounded-[8px] border border-white/15 bg-(--landing-bg-1) px-3.5 py-[12px] text-sm text-(--landing-text-primary) outline-none placeholder:text-(--landing-text-muted) focus-visible:ring-2 focus-visible:ring-(--landing-gold)"
                    {...register("message")}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="landing-cta-green mt-[8px] flex items-center justify-center gap-[8px] rounded-[8px] py-[12px] text-sm font-black text-(--landing-gold-fg) outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-(--landing-text-primary) disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? "Opening your email app…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </SectionContainer>
    </InfoPageLayout>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-xs font-bold text-(--landing-text-secondary)">
      {label}
      {children}
      {error && (
        <span role="alert" className="text-xs font-medium text-red-400">
          {error}
        </span>
      )}
    </label>
  )
}
