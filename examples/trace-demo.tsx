import { CheckIcon, MapIcon } from "lucide-react"

import { Spinner } from "@/registry/squish/ui/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/squish/ui/trace"

export default function Example() {
  return (
    <Trace className="max-w-md">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="done">
            <TraceIcon>
              <CheckIcon />
            </TraceIcon>
            <TraceTitle>Thought about your trip</TraceTitle>
            <TraceDescription>5 s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          Two days, no car, and one of you does not like museums. A town with a
          beach and a night train fits best.
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine status="done">
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Looked up night trains</TraceTitle>
        <TraceDescription>8 found</TraceDescription>
      </TraceLine>
      <TraceLine status="running" role="status">
        <TraceIcon>
          <Spinner className="size-5" />
        </TraceIcon>
        <TraceTitle>Comparing hotels</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <MapIcon />
        </TraceIcon>
        <TraceTitle>Draw the route</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
