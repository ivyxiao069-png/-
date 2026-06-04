type QuoteAction = {
  label: string;
  actionKey: string;
};

type TodayQuoteCardProps = {
  title: string;
  content: string;
  actions: QuoteAction[];
  onAction: (actionKey: string) => void;
};

export function TodayQuoteCard({ title, content, actions, onAction }: TodayQuoteCardProps) {
  return (
    <section className="group relative overflow-hidden rounded-card border border-line bg-gradient-to-br from-white/92 to-[#fbf4e8]/88 p-7 shadow-soft">
      <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-[80px] bg-sage/48" />
      <div className="relative">
        <div className="text-[13px] font-semibold text-forest">{title}</div>
        <blockquote className="mt-4 whitespace-pre-line text-[27px] font-semibold leading-[1.62] text-ink">
          {content}
        </blockquote>
        <div className="mt-6 flex flex-wrap gap-2 opacity-0 translate-y-2 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          {actions.map((action) => (
            <button
              key={action.actionKey}
              className="rounded-full border border-line bg-white/74 px-4 py-2 text-[13px] font-medium text-ink/76 transition hover:border-forest/25 hover:bg-sage/70 hover:text-forest"
              type="button"
              onClick={() => onAction(action.actionKey)}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
