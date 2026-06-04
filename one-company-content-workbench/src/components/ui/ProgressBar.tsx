type ProgressBarProps = {
  label?: string;
  value: number;
};

export function ProgressBar({ label, value }: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div>
      {label ? (
        <div className="mb-2 flex items-center justify-between text-[12px] text-muted">
          <span>{label}</span>
          <span className="font-semibold text-forest">{safeValue}%</span>
        </div>
      ) : null}
      <div className="h-2.5 overflow-hidden rounded-full bg-oat">
        <div
          className="h-full rounded-full bg-gradient-to-r from-moss to-forest transition-all duration-500"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
