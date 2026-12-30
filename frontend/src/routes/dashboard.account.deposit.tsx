import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { CreditCard, IndianRupee, QrCode } from "lucide-react"
import { useCreateDepositOrder } from "@/hooks/useWallet"
import { ApiError, friendlyErrorMessage } from "@/api/api-error"
import { ComingSoon } from "@/features/account/ComingSoon"
import { isAndroid, UpiPaymentPanel } from "@/features/account/UpiPaymentPanel"
import { StepHeading } from "@/features/account/StepHeading"
import { formatInr } from "@/lib/utils"

interface DepositSearch {
  status?: "pending"
}

export const Route = createFileRoute("/dashboard/account/deposit")({
  validateSearch: (search: Record<string, unknown>): DepositSearch => (search.status === "pending" ? { status: "pending" } : {}),
  component: DepositPage,
})

// Must stay in sync with the backend's createDepositOrderSchema.
const MIN_DEPOSIT = 49
const MAX_DEPOSIT = 100_000
const quickAmounts = [300, 500, 1000, 2000, 5000]
const PROCESSING_FEE = 0

const depositSchema = z.object({
  amount: z.coerce
    .number()
    .min(MIN_DEPOSIT, `Minimum deposit is ${formatInr(MIN_DEPOSIT)}`)
    .max(MAX_DEPOSIT, `Maximum deposit is ${formatInr(MAX_DEPOSIT)}`),
})
type DepositInput = z.input<typeof depositSchema>
type DepositValues = z.output<typeof depositSchema>

function DepositPage() {
  const { status } = Route.useSearch()
  const deposit = useCreateDepositOrder()
  const [couponMessage, setCouponMessage] = useState<string | null>(null)
  // Android only: the `upi://` link that was just handed to the phone.
  const [openedUpiLink, setOpenedUpiLink] = useState<string | null>(null)
  // Set when the gateway returns a raw `upi://` intent link and this device
  // can't open it on its own (desktop, iOS).
  const [upiIntent, setUpiIntent] = useState<{ url: string; amount: number } | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DepositInput, unknown, DepositValues>({ resolver: zodResolver(depositSchema), defaultValues: { amount: MIN_DEPOSIT as unknown as DepositInput["amount"] } })
  const amount = watch("amount")
  const numericAmount = Number(amount) || 0
  const totalPayable = numericAmount + PROCESSING_FEE

  async function onSubmit(values: DepositValues) {
    try {
      const order = await deposit.mutateAsync(values.amount)
      // A hosted https URL is opened as-is. On Android a `upi://` link is opened
      // directly, so the phone shows its installed UPI apps. Desktop has no UPI
      // app and iOS has no app chooser for `upi://`, so those get our own screen
      // (QR code / app buttons). Only the verified backend callback credits the wallet.
      if (/^upi:/i.test(order.paymentUrl)) {
        if (!isAndroid()) return setUpiIntent({ url: order.paymentUrl, amount: values.amount })
        setOpenedUpiLink(order.paymentUrl)
      }
      window.location.href = order.paymentUrl
    } catch {
      // Surfaced via deposit.isError/deposit.error below.
    }
  }

  if (upiIntent) {
    return (
      <div className="flex flex-col gap-4">
        <UpiPaymentPanel paymentUrl={upiIntent.url} amount={upiIntent.amount} onCancel={() => setUpiIntent(null)} />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {status === "pending" && (
        <div
          role="status"
          className="rounded-[var(--acc-radius-lg)] px-4 py-3 text-sm font-medium"
          style={{ background: "var(--acc-accent-soft)", color: "var(--acc-text-primary)" }}
        >
          Payment is pending confirmation. Your wallet updates after Verapay confirms the payment.
        </div>
      )}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <section className="rounded-[var(--acc-radius-lg)] border border-[color:var(--acc-border)] bg-[color:var(--acc-surface)] p-4">
              <StepHeading step={1} title="Enter Deposit Amount" />
              <div className="relative">
                <IndianRupee className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-[color:var(--acc-text-secondary)]" aria-hidden="true" strokeWidth={2.2} />
                <input
                  type="number"
                  step="1"
                  min={MIN_DEPOSIT}
                  max={MAX_DEPOSIT}
                  aria-label="Deposit amount"
                  aria-invalid={!!errors.amount}
                  className="w-full rounded-[var(--acc-radius-md)] border py-2.5 pr-4 pl-10 text-lg font-semibold outline-none focus:border-[color:var(--acc-accent)]"
                  style={{ background: "var(--acc-input-bg)", color: "var(--acc-input-fg)", borderColor: "var(--acc-input-border)" }}
                  {...register("amount")}
                />
              </div>
              <p className="mt-1.5 text-xs text-[color:var(--acc-text-secondary)]">
                Min: {formatInr(MIN_DEPOSIT)} Max: {formatInr(MAX_DEPOSIT)}
              </p>
              {errors.amount && (
                <p role="alert" className="mt-1 text-sm" style={{ color: "var(--acc-danger)" }}>
                  {errors.amount.message}
                </p>
              )}

              <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                {quickAmounts.map((preset) => {
                  const active = numericAmount === preset
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setValue("amount", preset as unknown as DepositInput["amount"], { shouldValidate: true })}
                      aria-pressed={active}
                      className="rounded-[var(--acc-radius-md)] border px-2 py-2 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[color:var(--acc-accent)]"
                      style={active ? { background: "var(--acc-accent)", borderColor: "var(--acc-accent)", color: "var(--acc-accent-fg)" } : { borderColor: "var(--acc-border)", color: "var(--acc-text-primary)" }}
                    >
                      {formatInr(preset)}
                    </button>
                  )
                })}
              </div>

              <div className="mt-4">
                <h3 className="mb-1.5 text-sm font-semibold text-[color:var(--acc-text-primary)]">Bonus Coupon (Optional)</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="WELCOME"
                    aria-label="Bonus coupon code"
                    className="flex-1 rounded-[var(--acc-radius-md)] border px-3 py-2 text-sm font-semibold uppercase outline-none focus:border-[color:var(--acc-accent)]"
                    style={{ background: "var(--acc-input-bg)", color: "var(--acc-input-fg)", borderColor: "var(--acc-input-border)" }}
                  />
                  <button
                    type="button"
                    onClick={() => setCouponMessage("Coupons aren't available yet — this deposit will go through without a bonus.")}
                    className="rounded-[var(--acc-radius-md)] px-4 py-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--acc-accent)]"
                    style={{ background: "var(--acc-accent)", color: "var(--acc-accent-fg)" }}
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <div className="mt-2">
                    <ComingSoon message={couponMessage} />
                  </div>
                )}
              </div>
            </section>

            {/* Payment Method (step 2) and the Payment Summary breakdown (step 3,
                below) are desktop-only — mobile goes straight from the amount
                (step 1) to the Deposit button, no intermediate steps to tap
                through. The button itself, and any error, still show on mobile. */}
            <section className="hidden rounded-[var(--acc-radius-lg)] border border-[color:var(--acc-border)] bg-[color:var(--acc-surface)] p-4 lg:block">
              <StepHeading step={2} title="Payment Method" />
              <p className="flex items-start gap-2 text-sm text-[color:var(--acc-text-secondary)]">
                <QrCode className="mt-0.5 size-4.5 shrink-0" style={{ color: "var(--acc-accent)" }} aria-hidden="true" strokeWidth={2.1} />
                You'll be redirected to a secure payment page to scan a QR code and complete payment. Your balance updates automatically once it's confirmed.
              </p>
            </section>
          </div>

          <section className="rounded-[var(--acc-radius-lg)] border border-[color:var(--acc-border)] bg-[color:var(--acc-surface)] p-4">
            <div className="hidden lg:block">
              <StepHeading step={3} title="Payment Summary" />
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[color:var(--acc-text-secondary)]">Deposit Amount</span>
                  <span className="font-semibold text-[color:var(--acc-text-primary)]">{formatInr(numericAmount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[color:var(--acc-text-secondary)]">Processing Fee</span>
                  <span className="font-semibold" style={{ color: "var(--acc-success-fg)" }}>
                    {PROCESSING_FEE === 0 ? "Free" : formatInr(PROCESSING_FEE)}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between border-t border-[color:var(--acc-border-soft)] pt-2">
                  <span className="text-sm font-semibold text-[color:var(--acc-text-primary)]">Total Payable</span>
                  <span className="text-lg font-semibold" style={{ color: "var(--acc-accent)" }}>
                    {formatInr(totalPayable)}
                  </span>
                </div>
              </div>
            </div>

            {openedUpiLink && !deposit.isPending && (
              <p role="status" className="mt-3 text-sm text-[color:var(--acc-text-secondary)]">
                Complete the payment in your UPI app. Your balance updates once it's confirmed.{" "}
                <a href={openedUpiLink} className="font-semibold underline" style={{ color: "var(--acc-accent)" }}>
                  App didn't open? Tap here
                </a>
              </p>
            )}

            {deposit.isError && (
              <p role="alert" className="mt-3 text-sm" style={{ color: "var(--acc-danger)" }}>
                {friendlyErrorMessage(deposit.error instanceof ApiError ? deposit.error : deposit.error)}
              </p>
            )}

            <button
              type="submit"
              disabled={deposit.isPending}
              className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-[var(--acc-radius-md)] text-sm font-semibold outline-none transition-opacity disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-7"
              style={{ background: "var(--acc-accent)", color: "var(--acc-accent-fg)" }}
            >
              <CreditCard className="size-4.5" aria-hidden="true" strokeWidth={2.2} />
              {deposit.isPending ? "Redirecting…" : "Proceed to Deposit"}
            </button>
          </section>
        </form>
    </div>
  )
}
