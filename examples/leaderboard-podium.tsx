import { Avatar, AvatarFallback } from "@/registry/squish/ui/avatar"
import {
  LeaderboardName,
  LeaderboardPlace,
  LeaderboardPodium,
  LeaderboardScore,
} from "@/registry/squish/ui/leaderboard"

export default function Example() {
  return (
    <LeaderboardPodium aria-label="Winners of this week">
      <LeaderboardPlace place={1}>
        <Avatar size="lg" aria-hidden>
          <AvatarFallback className="bg-pop text-pop-foreground">M</AvatarFallback>
        </Avatar>
        <LeaderboardName>Mei</LeaderboardName>
        <LeaderboardScore>420 XP</LeaderboardScore>
      </LeaderboardPlace>
      <LeaderboardPlace place={2}>
        <Avatar aria-hidden>
          <AvatarFallback className="bg-success text-success-foreground">O</AvatarFallback>
        </Avatar>
        <LeaderboardName>Omar</LeaderboardName>
        <LeaderboardScore>385 XP</LeaderboardScore>
      </LeaderboardPlace>
      <LeaderboardPlace place={3}>
        <Avatar aria-hidden>
          <AvatarFallback className="bg-destructive text-destructive-foreground">L</AvatarFallback>
        </Avatar>
        <LeaderboardName>Lucía</LeaderboardName>
        <LeaderboardScore>340 XP</LeaderboardScore>
      </LeaderboardPlace>
    </LeaderboardPodium>
  )
}
