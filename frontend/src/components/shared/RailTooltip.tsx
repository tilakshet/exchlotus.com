import type { ReactNode } from "react"
import { Tooltip } from "radix-ui"

/**
 * Hover/focus label for the icon-only sidebar rail. Rendered in a portal
 * (not a CSS ::after) because the rail itself scrolls — `overflow-y: auto`
 * forces `overflow-x` to clip too, which would cut off a label that pokes out
 * to the right of a 80px-wide column.
 */
export function RailTooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip.Provider delayDuration={0} skipDelayDuration={300}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="right"
            sideOffset={12}
            className="z-[60] rounded-lg bg-[#26861a] px-3 py-1.5 text-sm font-bold text-[#ffffff] shadow-[0_8px_24px_-6px_rgba(0,0,0,.7)]"
          >
            {label}
            <Tooltip.Arrow className="fill-[#26861a]" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}
