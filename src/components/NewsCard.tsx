interface NewsCardProps {
  category: string;
  title: string;
  excerpt: string;
  featured: boolean;
  index: number;
}

export default function NewsCard({ category, title, excerpt, featured, index }: NewsCardProps) {
  return (
    <article
      className="arena-news-card"
      data-featured={featured}
      data-reveal
      data-spot
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="arena-news-meta">
        <span className="arena-story-category">{category}</span>
        <span className="arena-news-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>{title}</h3>
      <p>{excerpt}</p>
      <span className="arena-news-more" aria-hidden="true">Read story <b>→</b></span>
    </article>
  );
}
