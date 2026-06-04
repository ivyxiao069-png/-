import { CheckCircle2 } from "lucide-react";

type TodoCardProps = {
  data: {
    title: string;
    items: string[];
    buttonLabel: string;
    actionKey: string;
  };
  onAction: (actionKey: string) => void;
};

export function TodoCard({ data, onAction }: TodoCardProps) {
  return (
    <article className="flex min-h-[260px] flex-col rounded-card border border-line bg-white/74 p-6 shadow-soft">
      <h3 className="text-[19px] font-semibold text-ink">{data.title}</h3>
      <ul className="mt-5 space-y-3">
        {data.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[14px] leading-6 text-ink/76">
            <CheckCircle2 className="mt-0.5 shrink-0 text-moss" size={17} strokeWidth={1.8} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <button
        className="mt-auto rounded-soft border border-line bg-paper/80 px-5 py-3 text-[14px] font-semibold text-ink/78 transition hover:bg-sage hover:text-forest"
        type="button"
        onClick={() => onAction(data.actionKey)}
      >
        {data.buttonLabel}
      </button>
    </article>
  );
}
