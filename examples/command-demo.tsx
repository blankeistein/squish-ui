import { CalendarIcon, CameraIcon, CreditCardIcon, SettingsIcon, UserIcon } from "lucide-react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/squish/ui/command"

export default function Example() {
  return (
    <Command label="Command menu" className="max-w-sm">
      <CommandInput placeholder="What do you want to do?" />
      <CommandList>
        <CommandEmpty>Nothing by that name</CommandEmpty>
        <CommandGroup heading="Start">
          <CommandItem>
            <CameraIcon />
            Add a photo
          </CommandItem>
          <CommandItem>
            <CalendarIcon />
            Plan a day out
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="You">
          <CommandItem>
            <UserIcon />
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <CreditCardIcon />
            Billing
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            Settings
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
