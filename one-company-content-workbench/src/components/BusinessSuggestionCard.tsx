import { ArrowRight } from "lucide-react";
import type { Suggestion } from "../data/mockDashboard";

type BusinessSuggestionCardProps = {
  suggestions: Suggestion[];
  onAction: (actionKey: string) => void;
};

export function BusinessSuggestionCard({ suggestions, onAction }: BusinessSuggestionCardProps) {
  return (
    <section className="rounded-card border border-line bg-paper/86 p-7 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-semibold text-ink">今日经营建议</h2>
          <p className="mt-2 text-[14px] leading-7 text-muted">
            基于你的主推产品、近期内容资产和本周运营节奏生成
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        {suggestions.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.actionKey}
              className="rounded-soft border border-line bg-white/68 p-5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-soft"
            >
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sage/76 text-forest">
                  <Icon size={19} strokeWidth={1.8} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-semibold text-moss">{item.category}</div>
                  <h3 className="mt-2 text-[16px] font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-muted">{item.description}</p>
                  <div className="mt-3 rounded-xl bg-oat/64 px-3 py-2 text-[12px] text-muted">
                    关联目标：<span className="font-medium text-ink/78">{item.target}</span>
                  </div>
                  <button
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink transition hover:border-forest/20 hover:bg-sage hover:text-forest"
                    type="button"
                    onClick={() => onAction(item.actionKey)}
                  >
                    {item.buttonLabel}
                    <ArrowRight size={14} strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <button
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-soft bg-forest px-5 py-4 text-[15px] font-semibold text-white shadow-[0_18px_38px_rgba(79,111,84,0.22)] transition hover:-translate-y-0.5 hover:bg-[#456149] hover:shadow-lift"
        type="button"
        onClick={() => onAction("suggestion.generate-today-content-pack")}
      >
        生成今日内容包
        <ArrowRight size={17} strokeWidth={1.9} />
      </button>
    </section>
  );
}
