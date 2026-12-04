import { MatchCard } from "@/components/match-card"

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-4 p-4">
      <h1 className="text-2xl font-semibold">Матчи сегодня</h1>
      <MatchCard
        home={{ name: "Астра", short: "АСТ" }}
        away={{ name: "Комета", short: "КОМ" }}
        status="live"
        homeScore={1}
        awayScore={0}
        minute={67}
      />
      <MatchCard
        home={{ name: "Орион", short: "ОРИ" }}
        away={{ name: "Вега", short: "ВЕГ" }}
        status="finished"
        homeScore={2}
        awayScore={2}
      />
      <MatchCard
        home={{ name: "Сириус", short: "СИР" }}
        away={{ name: "Полярис", short: "ПОЛ" }}
        status="scheduled"
        kickoff="19:30"
      />
    </main>
  )
}