import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { Dialog as DialogPrimitive } from "radix-ui"
import { Loader2, Wallet } from "lucide-react"
import { useWallet } from "@/hooks/useWallet"
import { GameLaunchModal } from "./GameLaunchModal"
import type { Game } from "@/types/catalog"

/**
 * Wires GameLaunchModal to the app's actual data sources instead of every
 * call site repeating the same currency lookup — currency comes from the
 * player's existing wallet (never a literal), mode is "real" because that's
 * the only mode this product currently offers a player-facing way to pick;
 * there's no demo/fun-mode UI anywhere in the app today. If one is ever
 * added, this is the one place that needs to start passing something other
 * than "real", not all of GameLaunchModal's callers individually.
 *
 * Also the one place that checks the wallet before a game opens. The backend
 * enforces the same rule; this check exists to offer a deposit instead of a
 * failed launch.
 */
export function GameLaunchModalConnected({ game, onClose }: { game: Game; onClose: () => void }) {
  const { data: wallet, isLoading, isFetching } = useWallet()
  const [cleared, setCleared] = useState(false)

  const isEmpty = wallet !== undefined && wallet.balance <= 0
  // A cached zero may be stale (e.g. a deposit just landed), so wait for the refetch.
  const isChecking = isLoading || (isEmpty && isFetching)

  // Checked once per launch: losing the last of the balance mid-game must not
  // close a running session. If the wallet can't be loaded, the backend decides.
  if (!cleared && !isChecking && !isEmpty) setCleared(true)

  if (cleared) {
    return <GameLaunchModal game={game} currency={wallet?.currency ?? "INR"} mode="real" onClose={onClose} />
  }

  return (
    <DialogPrimitive.Root open onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-[12px] border border-[color:var(--sb-border)] bg-[color:var(--sb-content-alt)] p-6 text-center shadow-2xl"
        >
          {isChecking ? (
            <>
              <DialogPrimitive.Title className="sr-only">Checking your wallet</DialogPrimitive.Title>
              <Loader2 className="mx-auto size-10 animate-spin text-[color:var(--sb-accent-gold)]" aria-hidden="true" />
              <p className="mt-3 text-sm text-[color:var(--sb-text-secondary)]">Checking your wallet…</p>
            </>
          ) : (
            <>
              <Wallet className="mx-auto size-10 text-[color:var(--sb-accent-gold)]" aria-hidden="true" />
              <DialogPrimitive.Title className="mt-3 text-lg font-black text-[color:var(--sb-text-primary)]">
                Your wallet is empty
              </DialogPrimitive.Title>
              <p className="mt-2 text-sm text-[color:var(--sb-text-secondary)]">Add money to play {game.gameName}.</p>
              <div className="mt-5 flex justify-center gap-3">
                <DialogPrimitive.Close className="rounded-[8px] border border-[color:var(--sb-border)] px-4 py-2 text-sm font-semibold text-[color:var(--sb-text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--sb-accent-gold)]">
                  Cancel
                </DialogPrimitive.Close>
                <Link
                  to="/dashboard/account/deposit"
                  onClick={onClose}
                  className="rounded-[8px] bg-[color:var(--sb-accent-gold)] px-4 py-2 text-sm font-black text-[color:var(--sb-accent-gold-fg)] outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Add money
                </Link>
              </div>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
