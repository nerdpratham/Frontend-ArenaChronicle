interface SportMatchCardProps {
  a: string;
  b?: string;
}

export default function SportMatchCard({ a, b }: SportMatchCardProps) {
  return (
    <div className="arena-sample-match">
      <span>{b ? "Sample matchup" : "Sample event"}</span>
      <strong>{a}{b && <> <span>vs</span> {b}</>}</strong>
    </div>
  );
}
