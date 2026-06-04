import type { Metric } from "../data/mockDashboard";
import { MetricCard } from "./MetricCard";

type MetricOverviewGridProps = {
  metrics: Metric[];
};

export function MetricOverviewGrid({ metrics }: MetricOverviewGridProps) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-[21px] font-semibold text-ink">数据概览</h2>
          <p className="mt-1 text-[13px] text-muted">先看经营节奏，再决定今天做什么。</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} metric={metric} />
        ))}
      </div>
    </section>
  );
}
