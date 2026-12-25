import { BellIcon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/squish/ui/alert-dialog"
import { Button } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button />}>Turn on reminders</AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-pop text-pop-foreground">
            <BellIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>One nudge a day?</AlertDialogTitle>
          <AlertDialogDescription>
            We remind you at 20:00. You can change the time later.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Not now</AlertDialogCancel>
          <AlertDialogAction>Remind me</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
