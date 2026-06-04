import {
  Archive,
  CalendarDays,
  ClipboardList,
  FileText,
  Gauge,
  Home,
  Layers3,
  PackageCheck,
  Settings,
  Sparkles,
  Sprout,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
};

export type Suggestion = {
  category: string;
  title: string;
  description: string;
  target: string;
  buttonLabel: string;
  actionKey: string;
  icon: LucideIcon;
};

export type Metric = {
  title: string;
  value: string;
  description: string;
  trend: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { label: "今日经营", icon: Home, active: true },
  { label: "内容资产", icon: Archive },
  { label: "内容生产", icon: FileText },
  { label: "产品转化", icon: PackageCheck },
  { label: "活动运营", icon: CalendarDays },
  { label: "系统设置", icon: Settings },
];

export const welcome = {
  greeting: "Hi，小沫，今天是你经营一人公司的第 428 天。",
  note: "今天不需要做很多事，先把一个好想法变成可以复用的内容资产。",
  status: {
    product: "超级影响力进阶俱乐部",
    progress: "3 / 7",
    actions: "4 个",
  },
};

export const quote = {
  title: "今日金句",
  content: "能持续被看见的人，\n不是永远有灵感，\n而是有一套让灵感沉淀的系统。",
  actions: [
    { label: "生成金句图", actionKey: "quote.generate-image" },
    { label: "改写成朋友圈", actionKey: "quote.rewrite-moments" },
    { label: "加入金句库", actionKey: "quote.save" },
    { label: "换一句", actionKey: "quote.refresh" },
  ],
};

export const suggestions: Suggestion[] = [
  {
    category: "内容动作",
    title: "发布一条案例型朋友圈",
    description: "为「超级影响力进阶俱乐部」补充信任感。",
    target: "为 9999 产品蓄水",
    buttonLabel: "生成朋友圈",
    actionKey: "suggestion.generate-moments",
    icon: Sparkles,
  },
  {
    category: "资产动作",
    title: "拆解一个小红书母选题",
    description: "把“一人公司内容经营系统”转化成图文选题。",
    target: "补充选题库",
    buttonLabel: "生成选题",
    actionKey: "suggestion.generate-topic",
    icon: Layers3,
  },
  {
    category: "产品动作",
    title: "整理一条学员反馈",
    description: "加入产品案例库，为后续转化做准备。",
    target: "增强产品信任素材",
    buttonLabel: "生成案例卡",
    actionKey: "suggestion.generate-case-card",
    icon: Users,
  },
  {
    category: "运营动作",
    title: "设计一个社群互动问题",
    description: "激活潜在用户对“内容提效”的真实需求。",
    target: "提升私域活跃",
    buttonLabel: "生成社群话术",
    actionKey: "suggestion.generate-community-copy",
    icon: Sprout,
  },
];

export const metrics: Metric[] = [
  {
    title: "内容资产",
    value: "36",
    description: "本月新增内容资产",
    trend: "+8 较上周",
    icon: Archive,
  },
  {
    title: "渠道经营",
    value: "4/6",
    description: "本周已完成渠道更新",
    trend: "朋友圈表现稳定",
    icon: Gauge,
  },
  {
    title: "产品转化",
    value: "5",
    description: "本周咨询线索",
    trend: "待跟进 3 人",
    icon: PackageCheck,
  },
  {
    title: "运营活动",
    value: "预热期",
    description: "半年度作品展",
    trend: "下一步：发布招募文案",
    icon: ClipboardList,
  },
];

export const todayContentPack = {
  title: "今日内容包",
  copy: "根据今日经营建议，一键生成多平台内容。",
  includes: ["朋友圈", "社群", "小红书", "视频号", "私聊话术"],
  buttonLabel: "立即生成",
  actionKey: "quick.generate-content-pack",
};

export const mainProduct = {
  eyebrow: "当前主推产品",
  title: "超级影响力进阶俱乐部",
  copy: "已有产品的人，不是缺内容灵感，而是缺一套能持续连接产品、用户和转化的内容经营系统。",
  actions: [
    { label: "生成种草内容", actionKey: "product.generate-seeding-copy" },
    { label: "查看产品资料", actionKey: "product.view-materials" },
  ],
};

export const todos = {
  title: "待处理事项",
  items: [
    "补充 1 条学员案例",
    "完成半年度作品展招募文案",
    "复盘上周高互动朋友圈",
    "更新 9999 产品 FAQ",
  ],
  buttonLabel: "查看全部",
  actionKey: "todo.view-all",
};
