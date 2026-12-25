import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/squish/ui/collapsible"

export default function Example() {
  return (
    <Collapsible className="w-full max-w-sm">
      <CollapsibleTrigger
        render={<Button variant="outline" className="w-full justify-between px-5" />}
      >
        Delivery details
        <ChevronDownIcon className="transition-[rotate] duration-300 ease-(--ease-squish) group-data-panel-open/collapsible-trigger:rotate-180 motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsibleContent className="px-5 text-muted-foreground">
        Arrives on Thursday between 9:00 and 12:00. The courier rings twice.
      </CollapsibleContent>
    </Collapsible>
  )
}
