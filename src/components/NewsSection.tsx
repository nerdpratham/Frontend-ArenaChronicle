import NewsCard from "./NewsCard";

const stories = [
  {
    category: "Tactics",
    title: "Comeback kings: How a tactical switch turned the tie",
    excerpt: "A bold half-time reshuffle flipped a two-goal deficit into a night to remember.",
  },
  {
    category: "Tournament play",
    title: "Underdogs triumph: A wildcard run ends in a historic upset",
    excerpt: "The lowest-ranked side left standing knocks out the tournament favourites.",
  },
  {
    category: "Player development",
    title: "Rising stars: Five prospects to watch this season",
    excerpt: "From the academy to the first team, meet the breakout names scouts are tracking.",
  },
  {
    category: "Transfers",
    title: "Transfer deadline drama: Inside a shock move",
    excerpt: "A record fee and a medical done in hours. Inside the deal that stunned the league.",
  },
  {
    category: "Records",
    title: "Records tumble: New season, new milestones",
    excerpt: "The opening weeks are already rewriting the record books across major leagues.",
  },
  {
    category: "Behind the scenes",
    title: "Inside a championship week",
    excerpt: "Training ground access, matchday rituals and the calm before the final.",
  },
];

export default function NewsSection() {
  return (
    <section id="news" className="arena-news" aria-labelledby="news-heading">
      <div className="arena-shell">
        <div className="arena-section-heading" data-reveal>
          <p className="arena-eyebrow">Story previews</p>
          <h2 id="news-heading">Sports news &amp; analysis.</h2>
        </div>
        <div className="arena-news-grid">
          {stories.map((story, index) => (
            <NewsCard key={story.title} {...story} featured={index === 0} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
