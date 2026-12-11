import LiveScoreTicker from "../components/LiveScoreTicker";
import Navbar from "../components/Navbar";
import HexImage from "../components/HexImage";
import SportsSection from "../components/SportsSection";
import NewsSection from "../components/NewsSection";
import useImmersive from "../lib/useImmersive";

function Hero() {
  return (
    <section className="arena-hero" aria-labelledby="hero-heading">
      <div className="arena-embers" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
      <div className="arena-shell arena-hero-layout">
        <div className="arena-hero-copy">
          <p className="arena-eyebrow">Sports news &amp; match coverage</p>
          <h1 id="hero-heading">
            <span className="arena-hero-kicker">Gear up for a</span>{" "}
            <span className="arena-hero-headline">season<br />{" "}in sport.</span>
          </h1>
          <p className="arena-hero-description">
            Follow the scores, tactics and stories behind the game. From football and cricket to
            Formula 1, tennis, basketball and UFC.
          </p>
          <div className="arena-hero-actions">
            <a href="#news" className="arena-primary-action">
              Read sports news <span aria-hidden="true">→</span>
            </a>
            <a href="#sports" className="arena-text-action">
              Explore sports <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <HexImage
          src="/messi-hero.webp"
          alt="Lionel Messi in his Barcelona No. 10 shirt, pointing to the sky"
          caption="Lionel Messi · FC Barcelona"
        />
      </div>
    </section>
  );
}

const marqueeItems = ["Football", "Cricket", "Formula 1", "Tennis", "Basketball", "UFC"];

function Marquee() {
  const run = (hidden: boolean) => (
    <ul className="arena-marquee-run" aria-hidden={hidden || undefined}>
      {marqueeItems.map((item) => (
        <li key={item}>{item}<i className="hex-clip" aria-hidden="true" /></li>
      ))}
    </ul>
  );
  return (
    <div className="arena-marquee" role="presentation">
      <div className="arena-marquee-track">
        {run(false)}
        {run(true)}
        {run(true)}
      </div>
    </div>
  );
}

export default function LandingPage() {
  useImmersive();
  return (
    <div className="arena-landing">
      <div className="arena-progress" aria-hidden="true" />
      <a className="arena-skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <LiveScoreTicker />
        <Hero />
        <Marquee />
        <SportsSection />
        <NewsSection />
      </main>
      <footer className="arena-footer">
        <div className="arena-shell arena-footer-inner">
          <a href="/" className="arena-wordmark">
            <span className="arena-brand-mark hex-clip" aria-hidden="true">A</span>
            <span>Arena <strong>Chronicle</strong></span>
          </a>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}
