interface NewsCardProps {
  title: string;
  excerpt: string;
}

export default function NewsCard({ title, excerpt }: NewsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 border border-brand-ink/5">
      <h4 className="text-sm font-extrabold text-brand-ink leading-snug mb-1.5">{title}</h4>
      <p className="text-xs text-brand-ink/60 leading-relaxed">{excerpt}</p>
    </div>
  );
}
