const matches = [
  { league: "EPL", home: "Arsenal", homeScore: 1, away: "Chelsea", awayScore: 4, time: "55'" },
  { league: "EPL", home: "Fullham", homeScore: 0, away: "Man United", awayScore: 2, time: "15'" },
  { league: "EPL", home: "Liverpool", homeScore: 4, away: "Tottenham", awayScore: 2, time: "15'" },
  { league: "EPL", home: "Reading", homeScore: 1, away: "Newcastle", awayScore: 2, time: "15'" },
  { league: "EPL", home: "Wolves", homeScore: 2, away: "Aston Villa", awayScore: 4, time: "15'" },
  { league: "EPL", home: "Man City", homeScore: 3, away: "Sunderland", awayScore: 1, time: "15'" },
  { league: "EPL", home: "Burnley", homeScore: 2, away: "Everton", awayScore: 1, time: "15'" },
];

function MatchScore({ match }: { match: typeof matches[0] }) {
  return (
    <div className="flex items-center gap-2 px-4 border-r border-white/10 shrink-0">
      <span className="text-xs text-white/50 font-semibold uppercase">{match.league}</span>
      <div className="flex flex-col text-xs text-white leading-tight">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange inline-block"></span>
          {match.home}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white/60 inline-block"></span>
          {match.away}
        </span>
      </div>
      <div className="flex flex-col text-xs font-bold text-white leading-tight text-right">
        <span>{match.homeScore}</span>
        <span>{match.awayScore}</span>
      </div>
      <span className="text-xs text-white/50 ml-1">{match.time}</span>
    </div>
  );
}

export default function LiveScoreTicker({ open }: { open: boolean }) {
  return (
    <div
      className={`bg-brand-green-dark flex items-center overflow-hidden transition-[max-height] duration-300 ease-in-out ${
        open ? "max-h-10 border-b border-white/10" : "max-h-0"
      }`}
    >
      <div className="flex items-center h-10 w-full">
        <div className="flex items-center gap-1 px-3 shrink-0 border-r border-white/10 h-full bg-brand-ink">
          <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse"></span>
          <span className="text-xs font-bold text-white uppercase tracking-wider">Live Score</span>
          <div className="ml-2 flex items-center gap-1 text-xs text-white bg-brand-green px-2 py-0.5 rounded">
            <span>EPL</span>
            <span>▾</span>
          </div>
        </div>
        <div className="flex items-center h-full overflow-x-auto scrollbar-none">
          {matches.map((m, i) => (
            <MatchScore key={i} match={m} />
          ))}
        </div>
        <button className="ml-auto px-3 text-white/50 hover:text-white shrink-0">›</button>
      </div>
    </div>
  );
}
