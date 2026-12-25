import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/registry/squish/ui/avatar"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar>
        <AvatarImage src="/faces/bear.svg" alt="Bruno" />
        <AvatarFallback>BR</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback className="bg-pop text-pop-foreground">AL</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        <Avatar>
          <AvatarImage src="/faces/cat.svg" alt="Cleo" />
          <AvatarFallback>CL</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="/faces/frog.svg" alt="Finn" />
          <AvatarFallback>FI</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+5</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
