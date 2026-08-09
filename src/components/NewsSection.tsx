import RadialHexDiagram from "./RadialHexDiagram";
import { defaultRadialLayout } from "../lib/hexLayout";
import NewsCard from "./NewsCard";

const news: { align: "left" | "right"; title: string; excerpt: string }[] = [
  {
    align: "left",
    title: "Comeback Kings: How A Tactical Switch Turned The Tie",
    excerpt: "A bold half-time reshuffle flipped a two-goal deficit into a night to remember.",
  },
  {
    align: "left",
    title: "Underdogs Triumph: Wildcard Run Ends In Historic Upset",
    excerpt: "The lowest-ranked side left standing just knocked out the tournament favourites.",
  },
  {
    align: "left",
    title: "Rising Stars: Five Prospects To Watch This Season",
    excerpt: "From the academy to the first team — the breakout names scouts are tracking.",
  },
  {
    align: "right",
    title: "Transfer Deadline Drama: Star Forward Completes Shock Move",
    excerpt: "A record fee and a medical done in hours — inside the deal that stunned the league.",
  },
  {
    align: "right",
    title: "Records Tumble: New Season, New Milestones",
    excerpt: "Opening weeks already rewriting the record books across every major league.",
  },
  {
    align: "right",
    title: "Behind The Scenes: Inside A Championship Week",
    excerpt: "Training ground access, matchday rituals and the calm before the final.",
  },
];

function CenterNewsHex() {
  return (
    <div className="hex-clip w-44 h-52 overflow-hidden shadow-xl border-[3px] border-brand-orange">
      <img src="/Messi.png" alt="Sports highlight" className="w-full h-full object-cover object-top" />
    </div>
  );
}

function HexPatternStrip() {
  const cols = 16;
  return (
    <div className="flex justify-center gap-1 py-10 opacity-90" aria-hidden="true">
      {Array.from({ length: cols }).map((_, i) => (
        <div
          key={i}
          className={`hex-clip w-6 h-7 ${i % 2 === 0 ? "bg-brand-green-light" : "bg-brand-orange"}`}
          style={{ marginTop: i % 2 === 0 ? 0 : 16 }}
        />
      ))}
    </div>
  );
}

export default function NewsSection() {
  const nodes = defaultRadialLayout(
    news.map((n) => <NewsCard key={n.title} title={n.title} excerpt={n.excerpt} />)
  );

  return (
    <section className="bg-white">
      <div className="py-20 px-6">
        <div className="text-center mb-16">
          <p className="text-brand-green font-semibold uppercase tracking-widest text-sm">Latest From The</p>
          <h2 className="text-4xl sm:text-5xl font-black text-brand-ink mt-1">Sports World</h2>
        </div>

        <RadialHexDiagram center={<CenterNewsHex />} nodes={nodes} />
      </div>

      <div className="bg-brand-green-dark">
        <HexPatternStrip />
      </div>
    </section>
  );
}
