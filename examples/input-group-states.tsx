import { AtSignIcon, LockIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/squish/ui/input-group"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupAddon>
          <AtSignIcon />
        </InputGroupAddon>
        <InputGroupInput defaultValue="cleo the cat" aria-label="Invalid" aria-invalid />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <LockIcon />
        </InputGroupAddon>
        <InputGroupInput defaultValue="cleo@example.com" aria-label="Disabled" disabled />
      </InputGroup>
    </div>
  )
}
