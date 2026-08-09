interface Competitor {
  name: string;
  emoji: string;
}

interface SportMatchCardProps {
  label: string;
  a: Competitor;
  b?: Competitor;
  date: string;
  time: string;
}

export default function SportMatchCard({ label, a, b, date, time }: SportMatchCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-brand-ink/10 shadow-sm w-full max-w-[220px]">
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-green">
        <span className="text-[10px] font-extrabold text-white uppercase tracking-widest">{label}</span>
      </div>
      <div className="p-3 flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-bold text-brand-ink">
            <span className="text-base leading-none">{a.emoji}</span>
            {a.name}
          </span>
        </div>
        {b ? (
          <>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-px bg-brand-ink/10" />
              <span className="text-[9px] font-bold text-brand-orange uppercase">vs</span>
              <div className="flex-1 h-px bg-brand-ink/10" />
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-brand-ink">
                <span className="text-base leading-none">{b.emoji}</span>
                {b.name}
              </span>
            </div>
          </>
        ) : null}
        <div className="flex items-center justify-between text-[10px] text-brand-ink/50 mt-1 border-t border-brand-ink/10 pt-1.5">
          <span>{date}</span>
          <span className="font-semibold text-brand-ink/70">{time}</span>
        </div>
      </div>
    </div>
  );
}
