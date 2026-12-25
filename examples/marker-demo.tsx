import { PhoneMissedIcon, UserPlusIcon } from "lucide-react"

import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/registry/squish/ui/marker"
import { Spinner } from "@/registry/squish/ui/spinner"

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Marker variant="separator">
        <MarkerContent>Yesterday</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <UserPlusIcon />
        </MarkerIcon>
        <MarkerContent>Cleo joined the group</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <PhoneMissedIcon />
        </MarkerIcon>
        <MarkerContent>You missed a call from Finn</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner className="size-5" />
        </MarkerIcon>
        <MarkerContent>Sending 4 photos</MarkerContent>
      </Marker>
    </div>
  )
}
