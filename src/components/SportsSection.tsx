import RadialHexDiagram from "./RadialHexDiagram";
import { defaultRadialLayout } from "../lib/hexLayout";
import SportMatchCard from "./SportMatchCard";

const sports = [
  {
    id: "football",
    name: "Football",
    emoji: "⚽",
    description: "Matchday tactics, league results and stories from the pitch.",
    a: "Arsenal",
    b: "Chelsea",
  },
  {
    id: "ufc",
    name: "UFC",
    emoji: "🥊",
    description: "Fight cards, weigh-ins and breakdowns from inside the Octagon.",
    a: "Silva",
    b: "Costa",
  },
  {
    id: "tennis",
    name: "Tennis",
    emoji: "🎾",
    description: "Grand Slam storylines and the players shaping the ATP and WTA tours.",
    a: "Alcaraz",
    b: "Sinner",
  },
  {
    id: "cricket",
    name: "Cricket",
    emoji: "🏏",
    description: "Series coverage and match analysis across Tests, ODIs and T20s.",
    a: "India",
    b: "Australia",
  },
  {
    id: "formula-1",
    name: "Formula 1",
    emoji: "🏎️",
    description: "Grid updates, race strategy and the decisions that shape a Grand Prix.",
    a: "Monaco Grand Prix",
  },
  {
    id: "basketball",
    name: "Basketball",
    emoji: "🏀",
    description: "Box scores, playoff matchups and the plays that swung the game.",
    a: "Lakers",
    b: "Celtics",
  },
];

export default function SportsSection() {
  const nodes = defaultRadialLayout(sports.map(({ id, name, emoji, description, a, b }, index) => (
    <article
      id={id}
      key={id}
      className="arena-sport-card"
      data-reveal
      data-spot
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="arena-sport-title">
        <span className="hex-clip" aria-hidden="true">{emoji}</span>
        <h3>{name}</h3>
      </div>
      <p>{description}</p>
      <SportMatchCard a={a} b={b} />
    </article>
  )));

  return (
    <>
      <nav className="arena-sport-navigation" aria-label="Jump to a sport">
        <ul className="arena-shell">
          {sports.map(({ id, name, emoji }) => (
            <li key={id}>
              <a href={`#${id}`}><span aria-hidden="true">{emoji}</span>{name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <section id="sports" className="arena-sports" aria-labelledby="sports-heading">
        <div className="arena-shell">
          <div className="arena-section-heading" data-reveal>
            <p className="arena-eyebrow arena-eyebrow-light">Six arenas, one chronicle</p>
            <h2 id="sports-heading">Explore by sport.</h2>
          </div>
          <RadialHexDiagram
            center={<div className="arena-hub hex-clip"><span className="hex-clip">A</span></div>}
            nodes={nodes}
          />
        </div>
      </section>
    </>
  );
}
