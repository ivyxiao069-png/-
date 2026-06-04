import {
  Archive,
  Bell,
  BookMarked,
  CalendarDays,
  FileText,
  Lightbulb,
  PackageCheck,
  PenLine,
  Send,
  ShoppingBag,
  Sprout,
  TrendingUp,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type HeroStatusItem = {
  label: string;
  value: string;
  progress?: number;
};

export type SuggestionItem = {
  id: number;
  text: string;
};

export type OverviewMetric = {
  label: string;
  value: string;
  unit?: string;
  change: string;
  icon: LucideIcon;
};

export type WorkspaceCard = {
  title: string;
  subtitle: string;
  meta: string;
  icon: LucideIcon;
  actionLabel: string;
  actionKey: string;
};

export type WeeklyPlan = {
  day: string;
  date: string;
  title: string;
  channel: string;
  status: "已发布" | "待发布" | "计划中";
};

export type RecentAsset = {
  id: string;
  title: string;
  type: string;
  detail: string;
  date: string;
};

export type TrendMetric = {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
};

export type AiReminder = {
  title: string;
  content: string;
  icon: LucideIcon;
};

export const heroStatusItems: HeroStatusItem[] = [
  { label: "主推产品", value: "《小沫的个人品牌指南》" },
  { label: "本周内容进度", value: "6 / 12 篇", progress: 50 },
  { label: "今日建议动作", value: "输出 1 篇干货内容" },
];

export const todayQuote = {
  content: "内容的价值，不在于一时的传播，\n而在于持续的陪伴与沉淀。",
  actions: [
    { label: "换一句", actionKey: "today.quote.refresh" },
    { label: "收藏", actionKey: "today.quote.save" },
    { label: "分享", actionKey: "today.quote.share" },
  ],
};

export const suggestions: SuggestionItem[] = [
  { id: 1, text: "输出一篇干货内容，巩固专业影响力" },
  { id: 2, text: "将历史爆款内容再利用，做二次分发" },
  { id: 3, text: "邀请 1 位潜在客户互动，推进关系" },
  { id: 4, text: "优化主推产品页面，提升转化效率" },
];

export const overviewMetrics: OverviewMetric[] = [
  { label: "内容资产", value: "362", unit: "篇", change: "较昨日 +12", icon: FileText },
  { label: "渠道经营", value: "8", unit: "个", change: "较昨日 +0", icon: Users },
  { label: "产品转化", value: "3", unit: "个", change: "较昨日 +1", icon: ShoppingBag },
  { label: "运营活动", value: "2", unit: "个进行中", change: "较昨日 +0", icon: CalendarDays },
];

export const workspaceCards: WorkspaceCard[] = [
  {
    title: "今日内容包",
    subtitle: "干货内容、朋友圈文案、配图建议与发布清单",
    meta: "5 份素材待生成",
    icon: BookMarked,
    actionLabel: "查看详情",
    actionKey: "today.workspace.content-pack",
  },
  {
    title: "当前主推产品",
    subtitle: "《小沫的个人品牌指南》",
    meta: "本周销量 28 人",
    icon: PackageCheck,
    actionLabel: "查看产品",
    actionKey: "today.workspace.product",
  },
  {
    title: "待处理事项",
    subtitle: "客户沟通、内容发布、资料归档",
    meta: "7 项待处理",
    icon: Bell,
    actionLabel: "查看事项",
    actionKey: "today.workspace.todos",
  },
];

export const weeklyPlans: WeeklyPlan[] = [
  { day: "周一", date: "05/19", title: "旧文干货", channel: "公众号", status: "已发布" },
  { day: "周二", date: "05/20", title: "客户案例", channel: "朋友圈", status: "已发布" },
  { day: "周三", date: "05/21", title: "运营思考", channel: "社群", status: "已发布" },
  { day: "周四", date: "05/22", title: "产品解析", channel: "小红书", status: "已发布" },
  { day: "周五", date: "05/23", title: "互动话题", channel: "朋友圈", status: "待发布" },
  { day: "今天", date: "05/24", title: "干货内容", channel: "公众号", status: "计划中" },
  { day: "周日", date: "05/25", title: "直播预告", channel: "视频号", status: "计划中" },
];

export const recentAssets: RecentAsset[] = [
  {
    id: "asset-1",
    title: "个人品牌定位的底层逻辑",
    type: "图文",
    detail: "阅读 2,341 · 收藏 312",
    date: "05/22",
  },
  {
    id: "asset-2",
    title: "3 个方法，帮你持续输出优质内容",
    type: "图文",
    detail: "阅读 1,872 · 收藏 256",
    date: "05/20",
  },
  {
    id: "asset-3",
    title: "如何把知识变成可信的产品？",
    type: "复盘",
    detail: "阅读 3,129 · 收藏 418",
    date: "05/18",
  },
];

export const trendMetrics: TrendMetric[] = [
  { label: "内容阅读", value: "18,732", change: "+23.6%", icon: TrendingUp },
  { label: "新增关注", value: "482", change: "+18.2%", icon: Sprout },
  { label: "私域新增", value: "126", change: "+15.7%", icon: Users },
  { label: "产品销售额", value: "￥9,842", change: "+31.4%", icon: ShoppingBag },
];

export const aiReminders: AiReminder[] = [
  {
    title: "内容复用机会",
    content: "你本周的「小红书」互动高于平均水平，建议加大该渠道内容投入。",
    icon: Archive,
  },
  {
    title: "表达风格提醒",
    content: "你的案例型内容收藏率更高，适合将今日干货补充一个真实场景。",
    icon: PenLine,
  },
  {
    title: "经营节奏提醒",
    content: "本周内容发布已完成 50%，建议今天至少完成 1 条深度输出。",
    icon: Lightbulb,
  },
];

export const todayActions = {
  generateContentPack: {
    label: "生成今日内容包",
    actionKey: "today.generate-content-pack",
    icon: Send,
  },
};
