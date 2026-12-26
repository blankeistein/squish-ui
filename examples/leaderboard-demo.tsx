"use client"

import * as React from "react"
import { ChevronsUpIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/registry/squish/ui/avatar"
import { Button } from "@/registry/squish/ui/button"
import {
  Leaderboard,
  LeaderboardItem,
  LeaderboardName,
  LeaderboardScore,
  LeaderboardZone,
} from "@/registry/squish/ui/leaderboard"

const PLAYERS = [
  { name: "Mei", points: 420, color: "bg-pop text-pop-foreground" },
  { name: "Omar", points: 385, color: "bg-success text-success-foreground" },
  { name: "Lucía", points: 340, color: "bg-destructive text-destructive-foreground" },
  { name: "You", points: 310, color: "bg-primary text-primary-foreground" },
  { name: "Jonas", points: 260, color: "bg-warning text-warning-foreground" },
]

export default function Example() {
  const [bonus, setBonus] = React.useState(0)
  const players = PLAYERS.map((player, place) => ({
    ...player,
    before: place + 1,
    points: player.name === "You" ? player.points + bonus : player.points,
  })).sort((one, other) => other.points - one.points)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <Leaderboard aria-label="Gold league">
        {players.flatMap((player, index) => [
          <LeaderboardItem
            key={player.name}
            rank={index + 1}
            change={player.before - index - 1}
            you={player.name === "You"}
          >
            <Avatar aria-hidden>
              <AvatarFallback className={player.color}>{player.name[0]}</AvatarFallback>
            </Avatar>
            <LeaderboardName>{player.name}</LeaderboardName>
            <LeaderboardScore>{player.points} XP</LeaderboardScore>
          </LeaderboardItem>,
          index === 2 && (
            <LeaderboardZone key="zone">
              <ChevronsUpIcon aria-hidden />
              On to the next league
            </LeaderboardZone>
          ),
        ])}
      </Leaderboard>
      <Button onClick={() => setBonus(bonus >= 120 ? 0 : bonus + 40)}>
        {bonus >= 120 ? "Start again" : "Earn 40 XP"}
      </Button>
    </div>
  )
}
