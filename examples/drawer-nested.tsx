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
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Order</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>One large pizza</DrawerTitle>
          <DrawerDescription>Tomato, basil and extra cheese for $14.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Drawer>
            <DrawerTrigger render={<Button variant="secondary" />}>Add a note</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Note for the kitchen</DrawerTitle>
                <DrawerDescription>They will cut it into eight slices.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button />}>Sounds good</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <DrawerClose render={<Button />}>Order now</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
