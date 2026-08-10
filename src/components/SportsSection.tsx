import RadialHexDiagram from "./RadialHexDiagram";
import { defaultRadialLayout } from "../lib/hexLayout";
import SportMatchCard from "./SportMatchCard";

interface Competitor {
  name: string;
  emoji: string;
}

interface Sport {
  sport: string;
  emoji: string;
  blurb: string;
  label: string;
  a: Competitor;
  b?: Competitor;
  date: string;
  time: string;
}

const sports: { align: "left" | "right"; data: Sport }[] = [
  {
    align: "left",
    data: {
      sport: "Football",
      emoji: "⚽",
      blurb: "Every goal and every derby — full-match highlights and live league tables.",
      label: "Next Match",
      a: { name: "Arsenal", emoji: "🔴" },
      b: { name: "Chelsea", emoji: "🔵" },
      date: "18 AUG",
      time: "20:00",
    },
  },
  {
    align: "left",
    data: {
      sport: "UFC",
      emoji: "🥊",
      blurb: "Fight cards, weigh-ins and post-fight breakdowns as they happen.",
      label: "Next Card",
      a: { name: "Silva", emoji: "🟥" },
      b: { name: "Costa", emoji: "🟦" },
      date: "23 AUG",
      time: "04:00",
    },
  },
  {
    align: "left",
    data: {
      sport: "Tennis",
      emoji: "🎾",
      blurb: "Set-by-set scoring from Grand Slams to every ATP and WTA tour stop.",
      label: "Next Match",
      a: { name: "Alcaraz", emoji: "🟨" },
      b: { name: "Sinner", emoji: "🟦" },
      date: "20 AUG",
      time: "18:30",
    },
  },
  {
    align: "right",
    data: {
      sport: "Cricket",
      emoji: "🏏",
      blurb: "Ball-by-ball scores and series schedules from every format.",
      label: "Next Match",
      a: { name: "India", emoji: "🇮🇳" },
      b: { name: "Australia", emoji: "🇦🇺" },
      date: "21 AUG",
      time: "14:00",
    },
  },
  {
    align: "right",
    data: {
      sport: "Formula 1",
      emoji: "🏎️",
      blurb: "Live timing, grid updates and race-weekend analysis lap by lap.",
      label: "Next Race",
      a: { name: "Monaco GP", emoji: "🏁" },
      date: "24 AUG",
      time: "13:00",
    },
  },
  {
    align: "right",
    data: {
      sport: "Basketball",
      emoji: "🏀",
      blurb: "Box scores, playoff brackets and buzzer-beater replays.",
      label: "Next Game",
      a: { name: "Lakers", emoji: "🟣" },
      b: { name: "Celtics", emoji: "🟢" },
      date: "19 AUG",
      time: "22:30",
    },
  },
];

function SportNode({ align, data }: { align: "left" | "right"; data: Sport }) {
  return (
    <div className={`flex flex-col gap-3 ${align === "right" ? "items-end" : "items-start"}`}>
      <div className={`flex items-start gap-3 ${align === "right" ? "flex-row-reverse text-right" : ""}`}>
        <div className="w-11 h-11 rounded-full bg-brand-green flex items-center justify-center text-xl shrink-0">
          {data.emoji}
        </div>
        <div>
          <h4 className="text-sm font-extrabold text-brand-ink uppercase tracking-wide">{data.sport}</h4>
          <p className="text-xs text-brand-ink/60 mt-1 max-w-[180px]">{data.blurb}</p>
        </div>
      </div>
      <SportMatchCard label={data.label} a={data.a} b={data.b} date={data.date} time={data.time} />
    </div>
  );
}

function CenterHex() {
  return (
    <div className="hex-clip w-44 h-52 bg-white border-[3px] border-brand-orange flex flex-col items-center justify-center shadow-xl text-center px-4">
      <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest">Zportex</span>
      <span className="text-2xl font-black text-brand-orange leading-tight mt-1">
        ALL
        <br />
        SPORTS
      </span>
    </div>
  );
}

export default function SportsSection() {
  const nodes = defaultRadialLayout(sports.map((s) => <SportNode key={s.data.sport} align={s.align} data={s.data} />));

  return (
    <section className="relative overflow-hidden bg-brand-cream py-20 px-6">
      <div
        className="absolute inset-0 bg-brand-green"
        style={{ clipPath: "polygon(40% 0%, 100% 0%, 100% 100%, 12% 100%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto mb-16">
        <p className="text-brand-green font-semibold uppercase tracking-widest text-sm">We Cover</p>
        <h2 className="text-4xl sm:text-5xl font-black text-brand-ink mt-1">Every Sport:</h2>
      </div>

      <div className="relative z-10">
        <RadialHexDiagram center={<CenterHex />} nodes={nodes} />
      </div>
    </section>
  );
}
