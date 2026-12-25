import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/squish/ui/avatar"
import { Card } from "@/registry/squish/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/registry/squish/ui/item"

const chats = [
  { name: "Bruno", text: "I saved you a seat by the window", time: "9:41", face: "bear" },
  { name: "Cleo", text: "Can you bring the tent on Friday?", time: "8:15", face: "cat" },
  { name: "Finn", text: "Found your umbrella", time: "Mon", face: "frog" },
]

export default function Example() {
  return (
    <Card className="w-full max-w-md p-1.5">
      <ItemGroup>
        {chats.map((chat, i) => (
          <React.Fragment key={chat.name}>
            {i > 0 && <ItemSeparator className="mx-3" />}
            <Item size="sm" render={<a href="#chat" />}>
              <ItemMedia>
                <Avatar>
                  <AvatarImage src={`/faces/${chat.face}.svg`} alt="" />
                  <AvatarFallback>{chat.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{chat.name}</ItemTitle>
                <ItemDescription className="line-clamp-1">{chat.text}</ItemDescription>
              </ItemContent>
              <ItemContent>
                <ItemDescription>{chat.time}</ItemDescription>
              </ItemContent>
            </Item>
          </React.Fragment>
        ))}
      </ItemGroup>
    </Card>
  )
}
