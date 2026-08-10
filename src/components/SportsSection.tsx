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
    <div className="relative w-44 h-52">
      {/* Extruded edge for depth */}
      <div className="hex-clip absolute inset-0 bg-brand-orange-dark translate-x-2 translate-y-2" />
      {/* Mid layer for a thicker, chunkier bevel */}
      <div className="hex-clip absolute inset-0 bg-brand-orange/70 translate-x-1 translate-y-1" />

      {/* Face */}
      <div
        className="hex-clip absolute inset-0 flex flex-col items-center justify-center text-center px-4 border-[3px] border-brand-orange"
        style={{
          background: "linear-gradient(155deg, #ffffff 0%, #f7f4ee 55%, #ece6d8 100%)",
          filter: "drop-shadow(0 14px 18px rgba(33,38,27,0.35))",
        }}
      >
        <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest">Arena Chronicle</span>
        <span className="text-2xl font-black text-brand-orange leading-tight mt-1">LIVE</span>
      </div>
    </div>
  );
}

export default function SportsSection() {
  const nodes = defaultRadialLayout(sports.map((s) => <SportNode key={s.data.sport} align={s.align} data={s.data} />));

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto mb-16">
        <p className="text-brand-green font-semibold uppercase tracking-widest text-sm">We Cover</p>
        <h2 className="text-4xl sm:text-5xl font-black text-brand-ink mt-1">Every Sport:</h2>
      </div>

      <RadialHexDiagram center={<CenterHex />} nodes={nodes} />
    </section>
  );
}
