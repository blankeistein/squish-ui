"use client"

import * as React from "react"
import { AppleIcon, CakeSliceIcon, CherryIcon } from "lucide-react"

import {
  SortableHandle,
  SortableItem,
  SortableList,
} from "@/registry/squish/ui/sortable-list"
import { Switch } from "@/registry/squish/ui/switch"

const PIES = {
  Cherry: CherryIcon,
  Apple: AppleIcon,
  Cheesecake: CakeSliceIcon,
}

export default function Example() {
  const [order, setOrder] = React.useState(Object.keys(PIES) as (keyof typeof PIES)[])

  return (
    <SortableList
      value={order}
      onValueChange={(next) => setOrder(next as typeof order)}
      aria-label="Pies on the menu"
      className="max-w-sm"
    >
      {order.map((name) => {
        const Icon = PIES[name]
        return (
          <SortableItem key={name} value={name} label={name} className="ps-4 pe-2">
            <Icon aria-hidden className="size-7 stroke-[2.5] text-primary-text" />
            <span className="flex-1">{name}</span>
            <Switch defaultChecked aria-label={`Show ${name}`} />
            <SortableHandle />
          </SortableItem>
        )
      })}
    </SortableList>
  )
}
