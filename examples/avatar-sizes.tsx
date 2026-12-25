import { Avatar, AvatarFallback, AvatarImage } from "@/registry/squish/ui/avatar"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar size="sm">
        <AvatarImage src="/faces/cat.svg" alt="Cleo" />
        <AvatarFallback>CL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/faces/cat.svg" alt="Cleo" />
        <AvatarFallback>CL</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/faces/cat.svg" alt="Cleo" />
        <AvatarFallback>CL</AvatarFallback>
      </Avatar>
    </div>
  )
}
