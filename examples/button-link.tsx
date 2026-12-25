import { buttonVariants } from "@/registry/squish/ui/button"

export default function Example() {
  return (
    <a href="#link" className={buttonVariants({ variant: "pop" })}>
      Open the menu
    </a>
  )
}
