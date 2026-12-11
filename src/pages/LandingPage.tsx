import LiveScoreTicker from "../components/LiveScoreTicker";
import Navbar from "../components/Navbar";
import HexImage from "../components/HexImage";
import SportsSection from "../components/SportsSection";
import NewsSection from "../components/NewsSection";

function Hero() {
  return (
    <section className="arena-hero" aria-labelledby="hero-heading">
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

export default function LandingPage() {
  return (
    <div className="arena-landing">
      <a className="arena-skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <LiveScoreTicker />
        <Hero />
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
