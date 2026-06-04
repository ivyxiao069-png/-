import { WandSparkles } from "lucide-react";

type TodayContentPackCardProps = {
  data: {
    title: string;
    copy: string;
    includes: string[];
    buttonLabel: string;
    actionKey: string;
  };
  onAction: (actionKey: string) => void;
};

export function TodayContentPackCard({ data, onAction }: TodayContentPackCardProps) {
  return (
    <article className="flex min-h-[260px] flex-col rounded-card border border-line bg-paper/88 p-6 shadow-soft">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-white">
        <WandSparkles size={20} strokeWidth={1.9} />
      </div>
      <h3 className="mt-5 text-[19px] font-semibold text-ink">{data.title}</h3>
      <p className="mt-3 text-[14px] leading-7 text-muted">{data.copy}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {data.includes.map((item) => (
          <span key={item} className="rounded-full bg-oat px-3 py-1.5 text-[12px] font-medium text-ink/72">
            {item}
          </span>
        ))}
      </div>
      <button
        className="mt-auto rounded-soft bg-forest px-5 py-3 text-[14px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#456149]"
        type="button"
        onClick={() => onAction(data.actionKey)}
      >
        {data.buttonLabel}
      </button>
    </article>
  );
}
