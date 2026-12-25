"use client"

import * as React from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/squish/ui/input-group"

export default function Example() {
  const [visible, setVisible] = React.useState(false)

  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput
          type={visible ? "text" : "password"}
          defaultValue="yarn-and-tuna"
          aria-label="Password"
          autoComplete="off"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-sm"
            aria-label="Show password"
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Discount code" aria-label="Discount code" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="default">Apply</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
