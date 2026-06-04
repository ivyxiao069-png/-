type WelcomeHeaderProps = {
  greeting: string;
  note: string;
  status: {
    product: string;
    progress: string;
    actions: string;
  };
};

export function WelcomeHeader({ greeting, note, status }: WelcomeHeaderProps) {
  return (
    <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="rounded-card border border-line bg-paper/80 p-7 shadow-soft">
        <div className="mb-5 inline-flex rounded-full border border-line bg-white/70 px-3 py-1 text-[12px] font-medium text-forest">
          今日经营
        </div>
        <h1 className="max-w-[760px] text-[30px] font-semibold leading-[1.35] text-ink">
          {greeting}
        </h1>
        <p className="mt-3 max-w-[680px] text-[16px] leading-8 text-muted">{note}</p>
      </div>

      <div className="rounded-card border border-line bg-white/72 p-6 shadow-soft">
        <div className="text-[13px] font-semibold text-forest">今日状态</div>
        <dl className="mt-5 space-y-4">
          <div>
            <dt className="text-[12px] text-muted">主推产品</dt>
            <dd className="mt-1 text-[15px] font-semibold text-ink">{status.product}</dd>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-soft bg-oat/70 p-3">
              <dt className="text-[12px] text-muted">本周内容进度</dt>
              <dd className="mt-1 text-[20px] font-semibold text-ink">{status.progress}</dd>
            </div>
            <div className="rounded-soft bg-sage/70 p-3">
              <dt className="text-[12px] text-muted">今日建议动作</dt>
              <dd className="mt-1 text-[20px] font-semibold text-forest">{status.actions}</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
