import { Archive } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card } from "./Card";
import { ProgressBar } from "./ProgressBar";

type StatCardProps = {
  helperText: string;
  icon?: LucideIcon;
  label: string;
  progress?: number;
  trend?: string;
  value: string;
};

export function StatCard({ helperText, icon: Icon = Archive, label, progress, trend, value }: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[13px] font-semibold text-muted">{label}</div>
          <div className="mt-4 text-[30px] font-semibold leading-none text-ink">{value}</div>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-sage/76 text-forest">
          <Icon size={19} strokeWidth={1.8} />
        </div>
      </div>
      <p className="mt-4 min-h-10 text-[13px] leading-5 text-muted">{helperText}</p>
      {progress !== undefined ? <div className="mt-4"><ProgressBar value={progress} /></div> : null}
      {trend ? <div className="mt-4 text-[12px] font-semibold text-forest">{trend}</div> : null}
    </Card>
  );
}
