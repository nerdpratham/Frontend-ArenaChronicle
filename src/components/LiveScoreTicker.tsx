import { useRef } from "react";

const matches = [
  { home: "Arsenal", homeScore: 1, away: "Chelsea", awayScore: 4, minute: 55 },
  { home: "Fulham", homeScore: 0, away: "Man United", awayScore: 2, minute: 15 },
  { home: "Liverpool", homeScore: 4, away: "Tottenham", awayScore: 2, minute: 15 },
  { home: "Reading", homeScore: 1, away: "Newcastle", awayScore: 2, minute: 15 },
  { home: "Wolves", homeScore: 2, away: "Aston Villa", awayScore: 4, minute: 15 },
  { home: "Man City", homeScore: 3, away: "Sunderland", awayScore: 1, minute: 15 },
  { home: "Burnley", homeScore: 2, away: "Everton", awayScore: 1, minute: 15 },
];

export default function LiveScoreTicker() {
  const scoreList = useRef<HTMLUListElement>(null);

  function scrollScores(direction: -1 | 1) {
    const list = scoreList.current;
    if (list) list.scrollBy({ left: direction * list.clientWidth });
  }

  return (
    <section id="scores" className="arena-scores" aria-labelledby="score-heading">
      <div className="arena-shell arena-score-layout">
        <div className="arena-score-label">
          <h2 id="score-heading"><span aria-hidden="true" />Scoreboard</h2>
          <p>Premier League · Sample scores</p>
        </div>
        <ul id="score-list" className="arena-score-list" ref={scoreList} tabIndex={0} aria-label="Sample match scores">
          {matches.map(({ home, homeScore, away, awayScore, minute }) => (
            <li key={home} className="arena-score-match">
              <span>{home}</span><strong>{homeScore}</strong>
              <span>{away}</span><strong>{awayScore}</strong>
              <span className="arena-score-minute" aria-label={`Minute ${minute}`}>{minute}′</span>
            </li>
          ))}
        </ul>
        <div className="arena-score-controls">
          <button type="button" onClick={() => scrollScores(-1)} aria-controls="score-list" aria-label="Previous scores">‹</button>
          <button type="button" onClick={() => scrollScores(1)} aria-controls="score-list" aria-label="More scores">›</button>
        </div>
      </div>
    </section>
  );
}
