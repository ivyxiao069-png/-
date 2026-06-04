import type { Metric } from "../data/mockDashboard";

type MetricCardProps = {
  metric: Metric;
};

export function MetricCard({ metric }: MetricCardProps) {
  const Icon = metric.icon;

  return (
    <article className="rounded-card border border-line bg-white/74 p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <div className="text-[13px] font-semibold text-muted">{metric.title}</div>
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-oat text-forest">
          <Icon size={18} strokeWidth={1.8} />
        </div>
      </div>
      <div className="mt-5 text-[32px] font-semibold leading-none text-ink">{metric.value}</div>
      <p className="mt-3 text-[13px] text-muted">{metric.description}</p>
      <div className="mt-4 rounded-full bg-sage/68 px-3 py-1.5 text-[12px] font-medium text-forest">
        {metric.trend}
      </div>
    </article>
  );
}
