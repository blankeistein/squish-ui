"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/squish/ui/drawer"

export default function Example() {
  const [glasses, setGlasses] = React.useState(6)

  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>Set a goal</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Water goal</DrawerTitle>
          <DrawerDescription>How many glasses do you want to drink a day?</DrawerDescription>
        </DrawerHeader>
        <div className="flex items-center justify-center gap-6">
          <Button
            size="icon"
            variant="secondary"
            aria-label="One glass less"
            disabled={glasses === 1}
            onClick={() => setGlasses(glasses - 1)}
          >
            <MinusIcon />
          </Button>
          <output className="w-20 text-center text-6xl font-extrabold tabular-nums">
            {glasses}
          </output>
          <Button
            size="icon"
            variant="secondary"
            aria-label="One glass more"
            disabled={glasses === 20}
            onClick={() => setGlasses(glasses + 1)}
          >
            <PlusIcon />
          </Button>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Save</DrawerClose>
          <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
