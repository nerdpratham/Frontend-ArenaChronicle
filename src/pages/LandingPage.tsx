import { useState } from "react";
import LiveScoreTicker from "../components/LiveScoreTicker";
import Navbar from "../components/Navbar";
import HexImage from "../components/HexImage";
import SportsSection from "../components/SportsSection";
import NewsSection from "../components/NewsSection";

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem-380px)]">
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-8 px-6 sm:px-10 py-6 lg:py-10 w-full">
        {/* LEFT — copy */}
        <div className="flex-1 max-w-xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-brand-ink/70 text-xs font-semibold uppercase tracking-widest">
              Official FIFA World Cup 2030 Streaming
            </span>
            <span className="bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
              Live
            </span>
          </div>

          <h1 className="font-black leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}>
            <span className="block text-brand-ink font-semibold">Gear Up For A</span>
            <span className="block text-brand-orange">SEASON IN SPORT</span>
          </h1>

          <p className="text-brand-ink/70 text-sm sm:text-base leading-relaxed mt-6 max-w-md">
            Breaking news, live scores and in-depth analysis — everything you need for the
            ultimate season, all in one feed.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-2 mt-8 text-brand-ink font-bold text-sm uppercase tracking-widest border-b-2 border-brand-orange pb-1 hover:text-brand-orange transition-colors"
          >
            Learn More <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* RIGHT — hex image over the green panel */}
        <div className="flex-1 flex justify-center lg:justify-end lg:-translate-x-28 lg:-translate-y-16">
          <HexImage src="/Messi.png" alt="Star player" ringHoleClassName="bg-brand-green" />
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [tickerOpen, setTickerOpen] = useState(false);

  return (
    <div className="bg-brand-cream flex flex-col">
      <LiveScoreTicker open={tickerOpen} />
      <Navbar tickerOpen={tickerOpen} onToggleTicker={() => setTickerOpen((v) => !v)} />
      <div
        className="relative overflow-hidden bg-brand-cream"
        style={{
          backgroundImage: "url(/greenline.png)",
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Hero />
        <SportsSection />
      </div>
      <NewsSection />
    </div>
  );
}
