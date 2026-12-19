import type { Server } from "node:http"
import { logger } from "./logger"

export interface ShutdownStep {
  name: string
  run: () => Promise<unknown> | unknown
}

export interface GracefulShutdownOptions {
  httpServer: Server
  /** Hard ceiling for the whole sequence; keep it below the container's stop_grace_period. */
  timeoutMs: number
  /**
   * Started as soon as the server stops listening and awaited together with
   * the in-flight HTTP requests. Use this for things that would otherwise
   * keep the HTTP server open (e.g. upgraded WebSocket connections).
   */
  duringDrain?: ShutdownStep[]
  /**
   * Run one at a time, in order, once the HTTP server has fully closed —
   * nothing can be using these resources any more. Each step is best-effort:
   * a failure is logged, makes the process exit non-zero, and does not stop
   * the remaining steps.
   */
  afterDrain: ShutdownStep[]
}

const STEP_TIMEOUT_MS = 5_000
// Share of the total budget in-flight requests get before their connections
// are closed forcefully; the rest is reserved for releasing resources.
const DRAIN_BUDGET_RATIO = 0.6

function withTimeout<T>(work: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: NodeJS.Timeout | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
  })
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer))
}

async function runStep(step: ShutdownStep, failures: string[]): Promise<void> {
  try {
    await withTimeout(Promise.resolve().then(step.run), STEP_TIMEOUT_MS, step.name)
    logger.info({ step: step.name }, "Shutdown step complete")
  } catch (err) {
    failures.push(step.name)
    logger.error({ err, step: step.name }, "Shutdown step failed")
  }
}

/**
 * Registers SIGTERM/SIGINT handlers that stop accepting connections, let
 * in-flight requests finish (bounded), then release resources and exit.
 *
 * Idempotent: the sequence runs once; later signals are logged and ignored,
 * so two signals can never run cleanup concurrently.
 */
export function registerGracefulShutdown(options: GracefulShutdownOptions): { shutdown: (signal: string) => Promise<void> } {
  let inProgress: Promise<void> | undefined

  async function run(signal: string): Promise<void> {
    const { httpServer, timeoutMs } = options
    const failures: string[] = []
    logger.info({ signal, timeoutMs }, "Shutdown started")

    const hardDeadline = setTimeout(() => {
      logger.error({ timeoutMs }, "Shutdown exceeded its time limit — forcing exit")
      process.exit(1)
    }, timeoutMs)
    hardDeadline.unref()

    try {
      // 1. Stop accepting new connections. In-flight requests keep running.
      const httpClosed = new Promise<void>((resolve) => {
        httpServer.close((err) => {
          if (err && (err as NodeJS.ErrnoException).code !== "ERR_SERVER_NOT_RUNNING") {
            failures.push("http-server")
            logger.error({ err }, "HTTP server close failed")
          }
          resolve()
        })
      })
      httpServer.closeIdleConnections()
      logger.info("HTTP server no longer accepting new connections")

      // 2. Let requests finish (and e.g. WebSockets close), within the drain budget.
      const drain = Promise.all([httpClosed, ...(options.duringDrain ?? []).map((step) => runStep(step, failures))])
      const drainBudgetMs = Math.floor(timeoutMs * DRAIN_BUDGET_RATIO)
      const drained = await withTimeout(drain.then(() => true), drainBudgetMs, "request drain").catch(() => false)
      if (!drained) {
        logger.warn({ drainBudgetMs }, "In-flight requests did not finish in time — closing their connections")
        httpServer.closeAllConnections()
        await drain
      }

      // 3. Release shared resources now that nothing is using them.
      for (const step of options.afterDrain) await runStep(step, failures)
    } catch (err) {
      failures.push("shutdown")
      logger.error({ err }, "Unexpected error during shutdown")
    }

    clearTimeout(hardDeadline)
    if (failures.length > 0) {
      logger.error({ failures }, "Shutdown finished with errors")
      process.exit(1)
    }
    logger.info("Shutdown complete")
    process.exit(0)
  }

  function shutdown(signal: string): Promise<void> {
    if (inProgress) {
      logger.warn({ signal }, "Shutdown already in progress — ignoring repeated signal")
      return inProgress
    }
    inProgress = run(signal)
    return inProgress
  }

  for (const signal of ["SIGTERM", "SIGINT"] as const) {
    process.on(signal, () => void shutdown(signal))
  }
  return { shutdown }
}
