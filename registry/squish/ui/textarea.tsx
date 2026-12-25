import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        // Sunk in like Input, and grows with what you type.
        "flex field-sizing-content min-h-28 w-full min-w-0 rounded-(--radius) border-2 border-input bg-card px-4 py-3 text-base font-medium text-card-foreground shadow-[inset_0_3px_0_var(--muted)] transition-[border-color] outline-none placeholder:text-muted-foreground",
        "focus-visible:border-primary focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-ring/40",
        "aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive/40",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
