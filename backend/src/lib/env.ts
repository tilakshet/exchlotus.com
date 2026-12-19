import "dotenv/config"
import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().url().default("redis://127.0.0.1:6379"),
  PORT: z.coerce.number().int().positive().default(4000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  /** Upper bound for graceful shutdown on SIGTERM/SIGINT. Keep below the container's stop_grace_period (docker-compose.prod.yml). */
  SHUTDOWN_TIMEOUT_MS: z.coerce.number().int().min(1000).default(20000),

  /** Comma-separated allowed origins. Unset = allow all (local dev only). */
  CORS_ORIGIN: z.string().optional(),

  // This provider authenticates with a single static API key sent as a
  // Bearer token — no separate token-exchange step (unlike the original
  // "Gaming API Specification v2.4" this integration started against,
  // which used OAuth2 agent_token:agent_secret → access_token). See
  // backend README "Provider integration — v2 endpoint set".
  GAMING_PROVIDER_BASE_URL: z.string().url(),
  GAMING_PROVIDER_API_KEY: z.string().min(1),
  MOCK_PROVIDER_PORT: z.coerce.number().int().positive().default(4100),

  GAMING_WEBHOOK_SHARED_SECRET: z.string().min(1),

  /** Authenticates admin/backend's server-to-server calls into POST /api/referral/internal/evaluate (referral.controller.ts) — the same static-shared-secret pattern as GAMING_WEBHOOK_SHARED_SECRET, not a player-facing credential. Lets a KYC approval in the (separate-process) admin backend trigger referral qualification re-evaluation without duplicating the reward-issuance logic into that codebase too. */
  REFERRAL_INTERNAL_SECRET: z.string().min(16),

  /** Gates POST /api/catalog/sync — an operator/cron action, not something any logged-in player should be able to trigger. */
  CATALOG_SYNC_SECRET: z.string().min(16),

  JWT_ACCESS_SECRET: z.string().min(16),
  JWT_REFRESH_SECRET: z.string().min(16),
  JWT_ACCESS_TTL: z.string().default("15m"),
  JWT_REFRESH_TTL_DAYS: z.coerce.number().int().positive().default(30),

  // Real-money payment gateway (PayIn deposits, Payout withdrawals) — see
  // backend/src/modules/payments. Neither callback the gateway sends is
  // signature-verified (undocumented by the provider); payments.service.ts
  // binds strictly to a pending order/withdrawal WE created instead. Kept
  // configured (Oro is not being deleted) even while Cashfree is the active
  // PayIn gateway — see gateway/oro-gateway.client.ts / cashfree-gateway.client.ts.
  PAYMENT_GATEWAY_BASE_URL: z.string().url(),
  PAYMENT_GATEWAY_CLIENT_ID: z.string().min(1),
  PAYMENT_GATEWAY_SECRET_ID: z.string().min(1),
  /** Used to build the per-transaction redirect_url sent to the PayIn API — where the player's browser returns to after paying. */
  PAYMENT_CALLBACK_BASE_URL: z.string().url(),

  // Cashfree PG (deposits) — active PayIn gateway (see cashfree-gateway.client.ts).
  // Unlike Oro's, Cashfree's webhook IS signature-verified — Cashfree has no
  // separate webhook secret to configure; per their own reference
  // implementation (github.com/cashfree/cashfree-pg-webhook), x-webhook-signature
  // is HMAC-SHA256'd with this same Client Secret, not a distinct one.
  CASHFREE_BASE_URL: z.string().url().default("https://sandbox.cashfree.com"),
  CASHFREE_CLIENT_ID: z.string().min(1),
  CASHFREE_CLIENT_SECRET: z.string().min(1),
  CASHFREE_API_VERSION: z.string().default("2023-08-01"),

  // HousholdBajar Cashfree-relay (active PayIn gateway — see
  // gateway/housholdbajar-cashfree.client.ts). HousholdBajar holds the real
  // Cashfree credentials and talks to Cashfree server-to-server; Exchlotus
  // never sees a Cashfree secret, only these two of its own.
  EXCHLOTUS_PAYMENT_API_URL: z.string().url(),
  /** Sent as X-Exchlotus-Key — authenticates this server to HousholdBajar's create-order endpoint. Must match the value configured on HousholdBajar. */
  EXCHLOTUS_PAYMENT_API_KEY: z.string().min(1),
  /** Verifies HousholdBajar's signed callback (X-HousholdBajar-Signature) — a separate secret from the API key above. Must match HousholdBajar's own EXCHLOTUS_CALLBACK_SECRET. */
  EXCHLOTUS_CALLBACK_SECRET: z.string().min(16),

  // Verapay PayIn integration. Credentials are used only by the backend.
  VERAPAY_BASE_URL: z.string().url().default("https://verapay.sspscloudnex.com"),
  VERAPAY_CLIENT_KEY: z.string().optional(),
  VERAPAY_CLIENT_SECRET: z.string().optional(),
  VERAPAY_WEBHOOK_SIGNING_SECRET: z.string().optional(),

  /** This backend's own public origin — used to build absolute URLs (e.g. support ticket image attachments) that admin/frontend, a different domain, can load directly. Unlike PAYMENT_CALLBACK_BASE_URL (the frontend's origin), this is the API's own. */
  PUBLIC_BASE_URL: z.string().url(),

  QRX_PAN_BASE_URL: z.string().url().default("https://qrxfintech.com/api"),
  QRX_CLIENT_ID: z.string().optional(),
  QRX_SECRET_ID: z.string().optional(),
  QRX_TIMEOUT_MS: z.coerce.number().int().positive().max(30_000).default(10_000),
  // Transactional SMS (BulkSMSConnect) — delivers the 6-digit OTP for Sign
  // Up phone verification and Forgot Password (see modules/notifications/sms
  // + auth.service.ts requestOtp). The message body MUST match the
  // DLT-approved template character-for-character ("Dear Customer, your OTP
  // for mobile verification is {#num#}. SSPS CLDNEX") or Indian operators
  // silently drop it.
  //
  // SMS_ENABLED=false (the default, for local/dev) sends nothing — requestOtp
  // returns the code as `devCode` in the response instead, so the flow stays
  // exercisable end to end without spending SMS credit. Production sets it true.
  SMS_ENABLED: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
  SMS_API_BASE_URL: z.string().url().default("https://bulksmsconnect.in/V2"),
  SMS_API_KEY: z.string().optional(),
  SMS_SENDER_ID: z.string().optional(),
  SMS_TIMEOUT_MS: z.coerce.number().int().positive().max(30_000).default(8_000),
}).refine((v) => v.EXCHLOTUS_CALLBACK_SECRET !== v.EXCHLOTUS_PAYMENT_API_KEY, {
  message: "EXCHLOTUS_CALLBACK_SECRET must not equal EXCHLOTUS_PAYMENT_API_KEY — they authenticate opposite directions (outbound request vs inbound callback) and must be independent secrets.",
  path: ["EXCHLOTUS_CALLBACK_SECRET"],
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error("Invalid environment configuration:", parsed.error.flatten().fieldErrors)
  throw new Error("Invalid environment configuration — see above for missing/invalid variables.")
}

export const env = parsed.data
