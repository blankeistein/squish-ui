import { BookOpenIcon, GlobeIcon, PencilIcon, XIcon } from "lucide-react"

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
          <TraceTitle className="font-bold">Worked for 24 seconds</TraceTitle>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="ml-0 flex flex-col gap-2.5 border-0 pl-0">
          <TraceLine>
            <TraceIcon>
              <BookOpenIcon />
            </TraceIcon>
            <TraceTitle>Read your travel notes</TraceTitle>
          </TraceLine>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine status="error">
                <TraceIcon>
                  <XIcon />
                </TraceIcon>
                <TraceTitle>Could not open the ferry times</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              The website of the port did not answer within 10 seconds.
            </TraceCollapsibleContent>
          </TraceCollapsible>
          <a href="#ferry">
            <TraceLine>
              <TraceIcon>
                <GlobeIcon />
              </TraceIcon>
              <TraceTitle>Found them on another page</TraceTitle>
              <TraceDescription>harbour.example</TraceDescription>
            </TraceLine>
          </a>
          <TraceLine>
            <TraceIcon>
              <PencilIcon />
            </TraceIcon>
            <TraceTitle>Changed your plan for Sunday</TraceTitle>
          </TraceLine>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <p className="text-base leading-relaxed font-medium">
        The last ferry leaves at 18:40, so I moved the walk to the morning.
      </p>
    </Trace>
  )
}
