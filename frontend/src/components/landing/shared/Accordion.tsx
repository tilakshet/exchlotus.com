import type { ReactNode } from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { ChevronDown } from "lucide-react"

export interface AccordionItemData {
  id: string
  question: string
  answer: ReactNode
}

/** FAQ-style expand/collapse list. `type="single" collapsible` — only one item open at a time, and the open one can be closed again. */
export function InfoAccordion({ items }: { items: AccordionItemData[] }) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className="flex flex-col divide-y divide-white/10 rounded-[10px] border border-white/10 bg-(--landing-bg-2)">
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.id} value={item.id} className="overflow-hidden">
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-[16px] px-[20px] py-[16px] text-left text-sm font-bold text-(--landing-text-primary) outline-none focus-visible:ring-2 focus-visible:ring-(--landing-gold) sm:text-base">
              {item.question}
              <ChevronDown
                className="size-[20px] shrink-0 text-(--landing-text-secondary) transition-transform duration-200 group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden px-[20px] text-sm text-(--landing-text-secondary) data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down sm:text-base">
            <div className="pt-[4px] pb-[16px]">{item.answer}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  )
}
