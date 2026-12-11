interface NewsCardProps {
  category: string;
  title: string;
  excerpt: string;
  featured: boolean;
}

export default function NewsCard({ category, title, excerpt, featured }: NewsCardProps) {
  return (
    <article className="arena-news-card" data-featured={featured}>
      <span className="arena-story-category">{category}</span>
      <h3>{title}</h3>
      <p>{excerpt}</p>
    </article>
  );
}
