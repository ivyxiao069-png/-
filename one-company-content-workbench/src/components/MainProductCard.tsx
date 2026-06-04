import { ArrowRight, BookOpen } from "lucide-react";

type MainProductCardProps = {
  data: {
    eyebrow: string;
    title: string;
    copy: string;
    actions: Array<{ label: string; actionKey: string }>;
  };
  onAction: (actionKey: string) => void;
};

export function MainProductCard({ data, onAction }: MainProductCardProps) {
  return (
    <article className="flex min-h-[260px] flex-col rounded-card border border-line bg-gradient-to-br from-white/90 to-sage/48 p-6 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div className="text-[12px] font-semibold text-forest">{data.eyebrow}</div>
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/76 text-forest">
          <BookOpen size={19} strokeWidth={1.8} />
        </div>
      </div>
      <h3 className="mt-5 text-[20px] font-semibold leading-7 text-ink">{data.title}</h3>
      <p className="mt-4 text-[14px] leading-7 text-muted">{data.copy}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {data.actions.map((action, index) => (
          <button
            key={action.actionKey}
            className={[
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition",
              index === 0
                ? "bg-forest text-white hover:-translate-y-0.5 hover:bg-[#456149]"
                : "border border-line bg-white/70 text-ink/76 hover:bg-white hover:text-forest",
            ].join(" ")}
            type="button"
            onClick={() => onAction(action.actionKey)}
          >
            {action.label}
            {index === 0 ? <ArrowRight size={14} strokeWidth={1.8} /> : null}
          </button>
        ))}
      </div>
    </article>
  );
}
