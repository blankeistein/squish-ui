import { ArrowUpIcon, FileTextIcon } from "lucide-react"

import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/registry/squish/ui/marker"

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Marker variant="separator" render={<button type="button" />}>
        <MarkerIcon>
          <ArrowUpIcon />
        </MarkerIcon>
        <MarkerContent>3 new messages</MarkerContent>
      </Marker>
      <Marker render={<a href="#notes" />}>
        <MarkerIcon>
          <FileTextIcon />
        </MarkerIcon>
        <MarkerContent>Finn changed the packing list</MarkerContent>
      </Marker>
    </div>
  )
}
