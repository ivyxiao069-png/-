import {
  Archive,
  BookOpen,
  ChevronRight,
  Leaf,
  MoreHorizontal,
  Paperclip,
  Quote,
  RotateCcw,
  Share2,
  Star,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { Tag } from "../../components/ui/Tag";
import {
  aiReminders,
  heroStatusItems,
  overviewMetrics,
  recentAssets,
  suggestions,
  todayActions,
  todayQuote,
  trendMetrics,
  weeklyPlans,
  workspaceCards,
} from "../../data/mock/todayOperations";

function logAction(actionKey: string) {
  console.log(actionKey);
}

function HeroCard() {
  return (
    <header className="relative overflow-hidden rounded-[26px] border border-archive-line bg-[#f7f1e8]/86 px-10 py-9 shadow-paper">
      <div className="archive-paper-texture absolute inset-0" aria-hidden="true" />
      <div className="botanical-sprig left-8 top-10" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="absolute bottom-5 left-7 flex items-end text-[#b79567]/50" aria-hidden="true">
        <BookOpen size={92} strokeWidth={1.05} />
        <Leaf className="-ml-5 mb-6 rotate-12" size={42} strokeWidth={1.2} />
      </div>
      <div className="absolute right-[330px] top-11 rotate-[-7deg] rounded-[4px] border border-[#e4d7c1] bg-paper/78 px-5 py-4 text-center text-[14px] leading-7 text-forest shadow-[0_12px_24px_rgba(88,75,55,0.08)]" aria-hidden="true">
        你比想象中<br />更有影响力
      </div>

      <div className="relative grid min-h-[240px] grid-cols-[1fr_330px] items-center gap-8 pl-[110px]">
        <div>
          <h1 className="text-[42px] font-semibold leading-tight tracking-[-0.02em] text-ink">
            Hi，小沫，
            <br />
            今天是你经营一人公司的第 <span className="font-serif text-forest">428</span> 天。
          </h1>
          <p className="mt-6 max-w-[680px] text-[16px] leading-8 text-muted">
            每一次真诚的表达，都是在为未来的影响力存档。
            <br />
            继续深耕，你正在走在属于自己的路上。
          </p>
        </div>

        <div className="rounded-[20px] border border-archive-line bg-paper/72 p-5 shadow-[0_14px_30px_rgba(88,75,55,0.08)]">
          <div className="space-y-5">
            {heroStatusItems.map((item) => (
              <div key={item.label} className="border-b border-archive-line pb-5 last:border-b-0 last:pb-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[13px] font-semibold text-ink">{item.label}</div>
                    <div className="mt-2 text-[13px] leading-6 text-muted">{item.value}</div>
                  </div>
                  <ChevronRight size={15} strokeWidth={1.8} className="mt-1 text-muted" />
                </div>
                {item.progress !== undefined ? (
                  <div className="mt-3">
                    <ProgressBar value={item.progress} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function QuoteCard() {
  return (
    <Card className="min-h-[260px] p-8">
      <Paperclip className="absolute right-7 top-5 rotate-12 text-[#8c806d]/62" size={32} strokeWidth={1.3} />
      <div className="flex items-start gap-4">
        <Quote className="mt-1 text-[#ded4c5]" size={34} strokeWidth={1.4} />
        <div>
          <h2 className="text-[20px] font-semibold text-ink">今日金句</h2>
          <p className="mt-8 whitespace-pre-line text-[24px] font-medium leading-[1.75] tracking-[-0.01em] text-ink">
            {todayQuote.content}
          </p>
          <div className="mt-5 text-right text-[13px] text-muted">小沫的经营笔记</div>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        {todayQuote.actions.map((action, index) => {
          const icons = [RotateCcw, Star, Share2];
          const Icon = icons[index];
          return (
            <Button key={action.actionKey} icon={<Icon size={15} strokeWidth={1.8} />} size="sm" onClick={() => logAction(action.actionKey)}>
              {action.label}
            </Button>
          );
        })}
      </div>
    </Card>
  );
}

function SuggestionCard() {
  const ActionIcon = todayActions.generateContentPack.icon;

  return (
    <Card className="p-6" title="今日经营建议">
      <div className="space-y-3">
        {suggestions.map((item) => (
          <button
            key={item.id}
            className="group flex w-full items-center gap-4 rounded-[16px] border border-archive-line bg-paper/68 px-4 py-3 text-left transition hover:bg-white"
            type="button"
            onClick={() => logAction(`today.suggestion.${item.id}`)}
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage/62 text-[14px] font-semibold text-forest">
              {item.id}
            </span>
            <span className="flex-1 text-[14px] font-medium text-ink">{item.text}</span>
            <ChevronRight size={15} strokeWidth={1.8} className="text-muted transition group-hover:text-forest" />
          </button>
        ))}
      </div>
      <Button
        className="mt-5 w-full"
        icon={<ActionIcon size={16} strokeWidth={1.8} />}
        variant="primary"
        onClick={() => logAction(todayActions.generateContentPack.actionKey)}
      >
        {todayActions.generateContentPack.label}
      </Button>
    </Card>
  );
}

function MetricOverview() {
  return (
    <section className="grid gap-5 lg:grid-cols-4">
      {overviewMetrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label} className="p-5">
            <div className="flex items-center justify-between">
              <Icon className="text-forest" size={24} strokeWidth={1.65} />
              <ChevronRight size={16} strokeWidth={1.8} className="text-muted" />
            </div>
            <div className="mt-5">
              <div className="text-[13px] font-semibold text-muted">{metric.label}</div>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-[32px] font-semibold leading-none text-ink">{metric.value}</span>
                {metric.unit ? <span className="pb-1 text-[13px] text-muted">{metric.unit}</span> : null}
              </div>
              <div className="mt-4 text-[13px] font-medium text-forest">{metric.change}</div>
            </div>
            <div className="mt-4 h-8 w-full text-forest/72" aria-hidden="true">
              <svg viewBox="0 0 120 32" className="h-full w-full">
                <path d="M4 24 C18 22, 22 13, 34 16 S52 28, 64 18 S82 10, 96 15 S108 20, 116 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </Card>
        );
      })}
    </section>
  );
}

function WorkspaceSection() {
  return (
    <section className="grid gap-5 lg:grid-cols-3">
      {workspaceCards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title} className="p-5">
            <div className="grid grid-cols-[112px_1fr] gap-5">
              <div className="relative min-h-[154px] overflow-hidden rounded-[18px] border border-archive-line bg-[#eee6d7] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.42)]">
                <div className="archive-paper-texture absolute inset-0" aria-hidden="true" />
                <div className="relative flex h-full flex-col justify-between">
                  <Icon className="text-forest" size={28} strokeWidth={1.5} />
                  <div>
                    <div className="text-[12px] font-semibold text-ink">{card.title}</div>
                    <div className="mt-1 text-[11px] text-muted">{card.meta}</div>
                  </div>
                </div>
              </div>
              <div className="flex min-w-0 flex-col">
                <h3 className="text-[18px] font-semibold text-ink">{card.title}</h3>
                <p className="mt-3 min-h-12 text-[13px] leading-6 text-muted">{card.subtitle}</p>
                <Tag tone="sage">{card.meta}</Tag>
                <Button className="mt-auto" size="sm" onClick={() => logAction(card.actionKey)}>
                  {card.actionLabel}
                </Button>
              </div>
            </div>
          </Card>
        );
      })}
    </section>
  );
}

function WeeklyRhythm() {
  return (
    <Card title="本周内容节奏" className="p-6">
      <div className="grid grid-cols-7 gap-3">
        {weeklyPlans.map((plan) => (
          <button
            key={`${plan.day}-${plan.date}`}
            className={[
              "min-h-[142px] rounded-[16px] border p-4 text-left transition hover:bg-white",
              plan.day === "今天" ? "border-forest/40 bg-sage/38 shadow-[0_12px_28px_rgba(79,111,84,0.08)]" : "border-archive-line bg-paper/56",
            ].join(" ")}
            type="button"
            onClick={() => logAction(`today.weekly.${plan.date}`)}
          >
            <div className="flex items-center justify-between text-[12px] text-muted">
              <span>{plan.day}</span>
              <span>{plan.date}</span>
            </div>
            <div className="mt-5 text-[14px] font-semibold leading-6 text-ink">{plan.title}</div>
            <div className="mt-2 text-[12px] text-muted">{plan.channel}</div>
            <div className="mt-5">
              <Tag tone={plan.status === "已发布" ? "sage" : plan.status === "待发布" ? "oat" : "paper"}>{plan.status}</Tag>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between text-[13px] text-muted">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-forest" />已发布</span>
          <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-honey" />待发布</span>
          <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-muted" />计划中</span>
        </div>
        <button className="font-semibold text-forest" type="button" onClick={() => logAction("today.calendar.more")}>查看完整日历</button>
      </div>
    </Card>
  );
}

function RecentAssets() {
  return (
    <Card title="最近沉淀内容资产" className="p-6">
      <div className="space-y-3">
        {recentAssets.map((asset) => (
          <button
            key={asset.id}
            className="flex w-full items-center gap-4 rounded-[16px] border border-transparent px-2 py-2 text-left transition hover:border-archive-line hover:bg-paper"
            type="button"
            onClick={() => logAction(`today.asset.${asset.id}`)}
          >
            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[12px] border border-archive-line bg-[#efe6d7]">
              <div className="archive-paper-texture absolute inset-0" aria-hidden="true" />
              <Archive className="absolute left-4 top-4 text-forest/72" size={25} strokeWidth={1.5} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-semibold text-ink">{asset.title}</div>
              <div className="mt-2 text-[12px] text-muted">{asset.detail}</div>
            </div>
            <Tag tone="sage">{asset.type}</Tag>
            <div className="w-12 text-right text-[12px] text-muted">{asset.date}</div>
          </button>
        ))}
      </div>
      <button className="mt-5 flex w-full items-center justify-center gap-2 text-[13px] font-semibold text-forest" type="button" onClick={() => logAction("today.assets.more")}>
        查看更多内容资产 <ChevronRight size={14} strokeWidth={1.8} />
      </button>
    </Card>
  );
}

function TrendSection() {
  return (
    <Card title="最近数据趋势" className="p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trendMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="rounded-[16px] border border-archive-line bg-paper/58 p-4">
              <div className="flex items-center justify-between text-muted">
                <Icon size={18} strokeWidth={1.6} />
                <span className="text-[12px] font-semibold text-forest">{metric.change}</span>
              </div>
              <div className="mt-4 text-[13px] text-muted">{metric.label}</div>
              <div className="mt-2 text-[24px] font-semibold text-ink">{metric.value}</div>
              <div className="mt-3 h-7 text-forest/72" aria-hidden="true">
                <svg viewBox="0 0 110 28" className="h-full w-full">
                  <path d="M3 22 C12 18, 17 24, 26 18 S42 8, 51 14 S65 22, 75 12 S92 8, 107 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function AiReminderSection() {
  return (
    <Card title="AI 提醒" className="p-6">
      <div className="space-y-4">
        {aiReminders.map((reminder) => {
          const Icon = reminder.icon;
          return (
            <div key={reminder.title} className="flex gap-4 border-b border-archive-line pb-4 last:border-b-0 last:pb-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage/55 text-forest">
                <Icon size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="text-[14px] font-semibold text-ink">{reminder.title}</div>
                <p className="mt-2 text-[13px] leading-6 text-muted">{reminder.content}</p>
              </div>
            </div>
          );
        })}
      </div>
      <button className="mt-5 flex items-center gap-2 text-[13px] font-semibold text-forest" type="button" onClick={() => logAction("today.ai.more")}>
        更多提醒 <ChevronRight size={14} strokeWidth={1.8} />
      </button>
    </Card>
  );
}

export function TodayOperationsPage() {
  return (
    <div className="space-y-7 pb-14">
      <HeroCard />

      <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <QuoteCard />
        <SuggestionCard />
      </section>

      <MetricOverview />
      <WorkspaceSection />
      <WeeklyRhythm />

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <RecentAssets />
        <AiReminderSection />
      </section>

      <TrendSection />

      <div className="flex items-center justify-center gap-2 pb-2 text-[12px] text-muted">
        <MoreHorizontal size={16} strokeWidth={1.7} />
        今天的经营记录，会成为未来可复用的内容资产。
      </div>
    </div>
  );
}
