import { Card, CardContent } from "@/components/ui/card"

type Team = {
  name: string
  short: string // короткое имя для кружка-логотипа
}

type MatchStatus = "scheduled" | "live" | "finished"

type MatchCardProps = {
  home: Team
  away: Team
  status: MatchStatus
  homeScore?: number
  awayScore?: number
  minute?: number
  kickoff?: string
}

export function MatchCard({
  home,
  away,
  status,
  homeScore,
  awayScore,
  minute,
  kickoff,
}: MatchCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4">
        <TeamBlock team={home} />
        <div className="flex flex-col items-center gap-1">
          {status === "scheduled" ? (
            <span className="text-2xl font-semibold tabular-nums">{kickoff}</span>
          ) : (
            <span className="text-3xl font-bold tabular-nums">
              {homeScore} : {awayScore}
            </span>
          )}
          <StatusLabel status={status} minute={minute} />
        </div>
        <TeamBlock team={away} />
      </CardContent>
    </Card>
  )
}

function TeamBlock({ team }: { team: Team }) {
  return (
    <div className="flex w-24 flex-col items-center gap-2 text-center">
      <div className="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-semibold">
        {team.short}
      </div>
      <span className="text-sm">{team.name}</span>
    </div>
  )
}

function StatusLabel({ status, minute }: { status: MatchStatus; minute?: number }) {
  if (status === "live") {
    return (
      <span className="flex items-center gap-1 text-xs font-medium text-live">
        <span className="size-2 animate-pulse rounded-full bg-live" />
        LIVE {minute}&apos;
      </span>
    )
  }
  if (status === "finished") {
    return <span className="text-xs text-muted-foreground">Завершён</span>
  }
  return <span className="text-xs text-muted-foreground">Скоро</span>
}